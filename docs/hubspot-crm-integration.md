# HubSpot CRM integration

The ZYS Advisory contact form submits to the server-side route:

`POST /api/contact`

The API validates the inquiry, applies basic spam controls, and sends the lead to HubSpot CRM using the official CRM Contacts API. The HubSpot Private App Token must only be stored in Vercel Environment Variables.

## Required Vercel Environment Variable

- `HUBSPOT_PRIVATE_APP_TOKEN`

## Recommended HubSpot Contact Properties

Create these custom contact properties in HubSpot, or change the matching environment variables to the internal names used in your HubSpot portal:

- `zys_service_interested`
- `zys_budget`
- `zys_message`
- `zys_lead_source`

Optional environment variable overrides:

- `HUBSPOT_SERVICE_INTERESTED_PROPERTY`
- `HUBSPOT_BUDGET_PROPERTY`
- `HUBSPOT_MESSAGE_PROPERTY`
- `HUBSPOT_SOURCE_PROPERTY`

## Field Mapping

- First Name -> `firstname`
- Last Name -> `lastname`
- Company -> `company`
- Country -> `country`
- Email -> `email`
- WhatsApp -> `phone`
- Service Interested -> `zys_service_interested` or `HUBSPOT_SERVICE_INTERESTED_PROPERTY`
- Budget -> `zys_budget` or `HUBSPOT_BUDGET_PROPERTY`
- Message -> `zys_message` or `HUBSPOT_MESSAGE_PROPERTY`
- Lead Source -> `zys_lead_source` or `HUBSPOT_SOURCE_PROPERTY`

## Spam Controls

- Honeypot field
- Minimum form completion time
- Maximum form age
- Basic per-IP rate limiting
- Email validation
- Message link-count validation
- Server-side required-field validation

## Behavior

If a contact with the same email already exists, the API updates that contact instead of creating a duplicate record.

## Service category handling

The browser submits a stable, unique service ID, not a mutable CRM option label.
Every inquiry preserves the exact service label in the existing
`zys_message` (or configured text property). If the private app can read the
current contact-property schema, the route matches explicit, non-hidden
service options by their real HubSpot internal values.

The previously observed HubSpot choices do not distinguish audit services,
business licenses and foreign investment consulting. Until those independent
CRM options are verified, the route preserves the precise request in the text
field rather than writing an incorrect accounting or Other categorization.
The legacy accounting value `VAccounting & bookkeeping` was a HubSpot internal
enum, not the form's displayed text. Explicit CRM schema-validation failures
for that service enum omit the invalid enum on a single retry while retaining
the submitted service in the message. Existing contacts are not overwritten
with guessed categories. Never conduct a production inquiry with fictitious
client data.

Run the local mock mapping test with `node --test scripts/tests/contact-mapping.cjs`.
