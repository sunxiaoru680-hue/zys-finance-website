import { fallbackHubSpotServiceValue, getContactServiceLabel, resolveHubSpotServiceValue } from "./contactOptions";

export type ContactSubmission = {
  firstName: string;
  lastName: string;
  company: string;
  country: string;
  email: string;
  whatsapp: string;
  serviceInterested: string;
  budget: string;
  message: string;
};

type HubSpotObjectResponse = {
  id?: string;
  properties?: Record<string, string>;
  message?: string;
  category?: string;
};

type HubSpotSearchResponse = {
  total?: number;
  results?: HubSpotObjectResponse[];
  message?: string;
  category?: string;
};

export function getHubSpotConfig() {
  return {
    privateAppToken: process.env.HUBSPOT_PRIVATE_APP_TOKEN || "",
    serviceInterestedProperty: process.env.HUBSPOT_SERVICE_INTERESTED_PROPERTY || "zys_service_interested",
    budgetProperty: process.env.HUBSPOT_BUDGET_PROPERTY || "zys_budget",
    messageProperty: process.env.HUBSPOT_MESSAGE_PROPERTY || "zys_message",
    sourceProperty: process.env.HUBSPOT_SOURCE_PROPERTY || "zys_lead_source"
  };
}

class HubSpotRequestError extends Error {
  constructor(public readonly status: number, public readonly payload: HubSpotObjectResponse | HubSpotSearchResponse) {
    super(safeHubSpotError(status, payload));
  }
}

function safeHubSpotError(status: number, payload: HubSpotObjectResponse | HubSpotSearchResponse) {
  const message = payload.message || "HubSpot request failed.";
  const category = payload.category ? ` ${payload.category}.` : "";
  return `HubSpot API error ${status}.${category} ${message}`;
}

function cleanProperties(properties: Record<string, string>) {
  return Object.fromEntries(Object.entries(properties).filter(([, value]) => value.trim().length > 0));
}

async function hubSpotFetch<T>(path: string, init: RequestInit) {
  const { privateAppToken } = getHubSpotConfig();

  if (!privateAppToken) {
    throw new Error("HUBSPOT_PRIVATE_APP_TOKEN is not configured.");
  }

  const response = await fetch(`https://api.hubapi.com${path}`, {
    ...init,
    headers: {
      Authorization: `Bearer ${privateAppToken}`,
      "Content-Type": "application/json",
      ...init.headers
    },
    cache: "no-store"
  });
  const payload = (await response.json()) as T & HubSpotObjectResponse & HubSpotSearchResponse;

  if (!response.ok) {
    throw new HubSpotRequestError(response.status, payload);
  }

  return payload as T;
}

type HubSpotProperty = {
  type?: string;
  options?: { label: string; value: string; hidden?: boolean }[];
};

async function getServiceValue(serviceId: string) {
  const { serviceInterestedProperty } = getHubSpotConfig();
  try {
    const property = await hubSpotFetch<HubSpotProperty>(`/crm/v3/properties/contacts/${encodeURIComponent(serviceInterestedProperty)}`, {
      method: "GET"
    });
    if (property.type === "enumeration") {
      return resolveHubSpotServiceValue(serviceId, property.options || []);
    }
    if (property.type === "string") return getContactServiceLabel(serviceId);
    return "";
  } catch {
    // A private-token schema permission may be absent. Preserve the full
    // service selection in the existing message field even in that case.
    return fallbackHubSpotServiceValue(serviceId);
  }
}

export function buildHubSpotContactProperties(submission: ContactSubmission, crmServiceValue: string) {
  const config = getHubSpotConfig();
  const serviceLabel = getContactServiceLabel(submission.serviceInterested);
  if (!serviceLabel) throw new Error("Unknown contact service.");
  const messageWithService = [
    `Service requested: ${serviceLabel}`,
    submission.message,
    ...(submission.budget ? [`Budget: ${submission.budget}`] : [])
  ].join("\n\n");

  return cleanProperties({
    firstname: submission.firstName,
    lastname: submission.lastName,
    company: submission.company,
    country: submission.country,
    email: submission.email,
    phone: submission.whatsapp,
    [config.serviceInterestedProperty]: crmServiceValue,
    [config.messageProperty]: messageWithService,
    [config.sourceProperty]: "ZYS Advisory website contact form"
  });
}

async function findContactByEmail(email: string) {
  const result = await hubSpotFetch<HubSpotSearchResponse>("/crm/v3/objects/contacts/search", {
    method: "POST",
    body: JSON.stringify({
      filterGroups: [
        {
          filters: [
            {
              propertyName: "email",
              operator: "EQ",
              value: email
            }
          ]
        }
      ],
      properties: ["email"],
      limit: 1
    })
  });

  return result.results?.[0] || null;
}

async function writeContact(path: string, method: "POST" | "PATCH", properties: Record<string, string>) {
  const post = (data: Record<string, string>) => hubSpotFetch<HubSpotObjectResponse>(path, {
    method,
    body: JSON.stringify({ properties: data })
  });
  try {
    return await post(properties);
  } catch (error) {
    const { serviceInterestedProperty } = getHubSpotConfig();
    // A rejected validation request has not created a contact. Only retry
    // when the response explicitly rejects this exact enum property.
    if (!(error instanceof HubSpotRequestError) || error.status !== 400 || !(serviceInterestedProperty in properties)) throw error;
    const response = JSON.stringify(error.payload);
    if (!response.includes("INVALID_OPTION") || !response.includes(serviceInterestedProperty)) throw error;
    const withoutInvalidEnum = { ...properties };
    delete withoutInvalidEnum[serviceInterestedProperty];
    return post(withoutInvalidEnum);
  }
}

export async function createOrUpdateHubSpotContact(submission: ContactSubmission) {
  const properties = buildHubSpotContactProperties(submission, await getServiceValue(submission.serviceInterested));
  const existing = await findContactByEmail(submission.email);

  if (existing?.id) {
    const updated = await writeContact(`/crm/v3/objects/contacts/${existing.id}`, "PATCH", properties);
    return {
      action: "updated" as const,
      contactId: updated.id || existing.id
    };
  }

  const created = await writeContact("/crm/v3/objects/contacts", "POST", properties);
  return {
    action: "created" as const,
    contactId: created.id || ""
  };
}
