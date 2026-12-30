export const contactServiceOptions = [
  { label: "China company registration", value: "china-company-registration", aliases: ["China Company Registration"] },
  { label: "Overseas company registration", value: "overseas-company-registration", aliases: ["Overseas Company Registration"] },
  { label: "Accounting & bookkeeping", value: "accounting-bookkeeping", aliases: ["Accounting & bookkeeping", "VAccounting & bookkeeping", "Accounting Service", "Accounting & Bookkeeping"] },
  { label: "Tax advisory", value: "tax-advisory", aliases: ["Tax Consulting", "Tax advisory"] },
  { label: "Tax planning", value: "tax-planning", aliases: ["Tax planning"] },
  { label: "Audit services", value: "audit-services", aliases: ["Audit services", "Audit Service", "Audit coordination"] },
  { label: "Business license application", value: "business-license", aliases: ["Business license application", "Business License", "Business licenses"] },
  { label: "Work visa", value: "work-visa", aliases: ["Visa Service", "Work visa", "Work Permit"] },
  { label: "Foreign investment consulting", value: "foreign-investment", aliases: ["Foreign investment consulting", "Foreign Investment"] }
] as const;

type ServiceOption = (typeof contactServiceOptions)[number];

export const contactBudgetOptions = [
  { label: "Under USD 1,000", value: "Under USD 1,000" },
  { label: "USD 1,000 - 3,000", value: "USD 1,000 - 3,000" },
  { label: "USD 3,000 - 5,000", value: "USD 3,000 - 5,000" },
  { label: "USD 5,000 - 10,000", value: "USD 5,000 - 10,000" },
  { label: "USD 10,000+", value: "USD 10,000+" },
  { label: "Not sure yet", value: "Not Sure Yet" }
] as const;

export function normalizeServiceInput(value: string) {
  return value.trim().toLowerCase().replace(/\s+/g, " ");
}

// Only a stable unique ID or the exact service label identifies a new selection.
// Cached clients may still send old values. Legacy "Other" is ambiguous, so
// preserve the inquiry without guessing which service the visitor chose.
const legacyServiceIds: Record<string, string> = {
  "china company registration": "china-company-registration",
  "overseas company registration": "overseas-company-registration",
  "vaccounting & bookkeeping": "accounting-bookkeeping",
  "tax consulting": "tax-advisory",
  "tax planning": "tax-planning",
  "accounting service": "audit-services",
  "visa service": "work-visa",
  "other": "legacy-other"
};

export function normalizeContactService(value: string) {
  const normalized = normalizeServiceInput(value);
  return contactServiceOptions.find((option) => option.value === normalized || normalizeServiceInput(option.label) === normalized)?.value
    || (Object.hasOwn(legacyServiceIds, normalized) ? legacyServiceIds[normalized] : "");
}

export function getContactServiceLabel(value: string) {
  return contactServiceOptions.find((option) => option.value === value)?.label
    || (value === "legacy-other" ? "Other (legacy form; exact service not specified)" : "");
}

type HubSpotOption = { label: string; value: string; hidden?: boolean };

// Only match one unambiguous, non-hidden, semantically correct CRM option.
// Prefer the exact public label, then the service's existing verified aliases.
export function resolveHubSpotServiceValue(serviceId: string, options: HubSpotOption[]) {
  const service: ServiceOption | undefined = contactServiceOptions.find((option) => option.value === serviceId);
  if (!service) return "";
  const active = options.filter((option) => !option.hidden && option.value?.trim());
  for (const label of [service.label, ...service.aliases]) {
    const normalized = normalizeServiceInput(label);
    const matches = active.filter((option) => normalizeServiceInput(option.label) === normalized);
    if (matches.length === 1) return matches[0].value;
    if (matches.length > 1) return "";
  }
  for (const alias of [service.label, ...service.aliases]) {
    const normalized = normalizeServiceInput(alias);
    const matches = active.filter((option) => normalizeServiceInput(option.value) === normalized);
    if (matches.length === 1) return matches[0].value;
    if (matches.length > 1) return "";
  }
  return "";
}

// If the private app lacks property-schema read scope, only these legacy
// values have a clear service meaning. Never classify audit, licensing or
// foreign-investment requests as accounting or Other.
const fallbackServiceValues: Record<string, string> = {
  "china-company-registration": "China Company Registration",
  "overseas-company-registration": "Overseas Company Registration",
  "accounting-bookkeeping": "VAccounting & bookkeeping",
  "tax-advisory": "Tax Consulting",
  "tax-planning": "Tax planning",
  "work-visa": "Visa Service"
};

export function fallbackHubSpotServiceValue(serviceId: string) {
  return Object.hasOwn(fallbackServiceValues, serviceId) ? fallbackServiceValues[serviceId] : "";
}

const budgetValueByNormalizedInput = new Map(
  contactBudgetOptions.flatMap((option) => [
    [normalizeServiceInput(option.label), option.value],
    [normalizeServiceInput(option.value), option.value]
  ])
);

export function mapBudgetToHubSpotValue(value: string) {
  const normalized = normalizeServiceInput(value);
  return normalized ? budgetValueByNormalizedInput.get(normalized) || "" : "";
}
