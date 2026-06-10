# Integrating With HubSpot I: Foundations Practicum

A Node/Express application that connects to the HubSpot CRM API to display and create custom object records.

## Custom Object List View

> **Replace the URL below with your actual test account URL before submitting.**

[Custom Object List View](https://app.hubspot.com/contacts/YOUR-TEST-ACCOUNT-ID/objects/YOUR-CUSTOM-OBJECT-ID/views/all/list)

---

## Stack

- **Node.js** + **Express** — server and routing
- **Axios** — HTTP requests to HubSpot API
- **Pug** — HTML templating
- **dotenv** — environment variable management

## Setup

1. **Clone the repo**
   ```bash
   git clone https://github.com/YOUR-USERNAME/YOUR-REPO-NAME.git
   cd YOUR-REPO-NAME
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Configure environment variables**
   ```bash
   cp .env.example .env
   ```
   Open `.env` and fill in:
   - `PRIVATE_APP_ACCESS_TOKEN` — your HubSpot private app token
   - `CUSTOM_OBJECT_TYPE` — your custom object type ID (e.g. `2-12345678`)

4. **Update `index.js`** — set `CUSTOM_PROPERTIES` to match the three property names you created in HubSpot.

5. **Run the app**
   ```bash
   node index.js
   ```
   Then open [http://localhost:3000](http://localhost:3000).

## Routes

| Method | Path          | Description                              |
|--------|---------------|------------------------------------------|
| GET    | `/`           | Homepage — table of all custom records   |
| GET    | `/update-cobj`| Form to create a new record              |
| POST   | `/update-cobj`| Submits the form & creates the CRM record|

## HubSpot Permissions Required

- `crm.schemas.custom` (read + write)
- `crm.objects.custom` (read + write)
- `crm.objects.contacts` (read + write)
