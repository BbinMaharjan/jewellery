# SOFTWARE REQUIREMENTS SPECIFICATION (SRS)

## D Square Jewellers – Admin Portal & Daily Rate Management System

**Project Name:** D Square Jewellers – Admin Portal & Rate Backend  
**Project Type:** Next.js Admin Portal + Mongoose Backend (Integrating Existing Landing Page)  
**Version:** 1.2 (Updated with Dashboard Component Design)  
**Target Market:** Nepal (Kirtipur, Kathmandu)  
**Currency Display Format:** `NRs. XX,XXX` (Nepalese Rupee)  
**Timezone:** Asia/Kathmandu (UTC+05:45)

---

## 1. SCOPE & INTEGRATION CONSTRAINT

### 1.1 Core Objective

Build a secure **Admin Portal** with authentication and **MongoDB (Mongoose)** persistence so authorized administrators can log in, enter/update daily **Gold 24K** and **Silver** market rates, and dynamically power the **existing public landing page** (`/`).

### 1.2 Preserve Existing Landing Page Design

- **Do NOT redesign or replace the existing public landing page UI** (`/`).
- Only connect the existing landing page's dynamic fields to the latest published `DailyRate` document (and `ShopSettings` if configured) from MongoDB:
  - **English (AD) Date & Weekday:** e.g., `December 16, 2026` and `(Wednesday)`
  - **Nepali (BS) Date & Weekday:** e.g., `३१ मंसिर २०८३` and `(बुधबार)`
  - **Gold 24K:**
    - `Per Tola (11.664 g)` → formatted as `NRs. 196,200`
    - `Per 10 Grams` → formatted as `NRs. 168,500`
  - **Silver:**
    - `Per Tola (11.664 g)` → formatted as `NRs. 2,150`
    - `Per 10 Grams` → formatted as `NRs. 1,842`
  - **Footer Shop Info (Optional dynamic binding, fallback to existing hardcoded values):**
    - Notice text: `"Rates update once every morning based on daily market openings."`
    - Address: `"Kirtipur, Kathmandu"`
    - Phones: `"9851132038 | 9851044342"`
    - Email: `"dsquarejewellers2075@gmail.com"`

### 1.3 Explicit Exclusions

Do **NOT** implement:

- 22K Gold rate fields (the landing page displays **Gold 24K** and **Silver** only)
- Product catalog, shopping cart, checkout, payments, customer accounts, or inventory management
- Public admin sign-up / registration

---

## 2. TECHNOLOGY STACK

| Technology               | Purpose                                                                         |
| :----------------------- | :------------------------------------------------------------------------------ |
| Next.js (App Router)     | Full-stack framework (preserving existing landing page)                         |
| TypeScript               | Strict type safety across models, APIs, and UI                                  |
| And Design, Tailwind CSS | Clean admin portal styling (matching `#4a0e0b` maroon & `#c9932c` gold accents) |
| MongoDB Atlas + Mongoose | Database and ODM                                                                |
| Auth.js (NextAuth v5)    | Admin credentials authentication & JWT/HTTP-only cookie sessions                |
| React Hook Form + Zod    | Client and server validation                                                    |
| Lucide React             | Admin icons                                                                     |
| Ant Design               | Admin portal UI components for dashboard, login, rates, and settings pages      |

---

## 3. ADMIN PORTAL REQUIREMENTS

All `/admin/*` routes (except `/admin/login`) and `/api/admin/*` routes must be protected on the server.

### 3.1 Admin Login

- **Route:** `/admin/login`
- **Fields:**
  - Email address
  - Password
  - Submit button ("Sign In")
- **Behavior:**
  - Validate credentials against `admins` collection using `bcryptjs` password comparison.
  - Reject inactive admins (`isActive: false`).
  - Redirect authenticated admins to `/admin/dashboard` (or `callbackUrl`).
  - If already logged in, visiting `/admin/login` redirects to `/admin/dashboard`.
  - Provide a CLI seed script (`npm run seed:admin`) to create the initial admin user from `.env`.

### 3.2 Admin Dashboard

- **Route:** `/admin/dashboard` (also alias `/admin` -> redirect to `/admin/dashboard`)
- **Dashboard Component Design:**
  - **Summary Cards:** The dashboard displays four summary cards showing the latest published Gold 24K and Silver rates:
    1. **Gold 24K (Per Tola):** Latest published `NRs. XX,XXX` (fetched from the most recent published `DailyRate` document)
    2. **Gold 24K (Per 10 Grams):** Latest published `NRs. XX,XXX` (fetched from the most recent published `DailyRate` document)
    3. **Silver (Per Tola):** Latest published `NRs. X,XXX` (fetched from the most recent published `DailyRate` document)
    4. **Silver (Per 10 Grams):** Latest published `NRs. X,XXX` (fetched from the most recent published `DailyRate` document)
  - **Data Source:** Rates are fetched server-side from `/api/admin/rates` and filtered for `status: "published"`, sorted by `rateKey` descending. If no published rate exists, default hardcoded values are shown as fallback.
  - **Status Banner & Quick Actions:**
    - Display currently live AD date and BS date (`३१ मंसिर २०८३`), with last updated timestamp in `Asia/Kathmandu`.
    - Primary CTA button: **"+ Add / Update Today's Rate"** (`/admin/rates/new`).
    - Link to view live landing page (`/`) in a new tab.
    - Recent 7–10 rate entries table with quick Edit / Publish / Unpublish actions.
  - **Component Behavior:**
    - Cards dynamically update when a new rate is published.
    - Fallback displays `NRs. XXXXXX` for Gold and `NRs. XXXX` for Silver when no published rate is found in the database.
    - Rate values are formatted in Nepalese format `NRs. XX,XXX` using `en-NP` locale.
    - Ant Design (antd v6.7.3) components used for: Card (rate summary cards), Button (action buttons), Form, Input, Select, and Table components for consistent UI design across all admin pages.

### 3.3 Daily Rate Management (List)

- **Route:** `/admin/rates`
- **Table Columns:**
  - AD Date (`YYYY-MM-DD` & display label)
  - BS Date (`३१ मंसिर २०८३`)
  - Gold 24K / Tola (`NRs.`)
  - Gold 24K / 10g (`NRs.`)
  - Silver / Tola (`NRs.`)
  - Silver / 10g (`NRs.`)
  - Status badge (`Published` / `Draft`)
  - Last Updated (`Asia/Kathmandu`)
  - Actions: `Edit`, `Publish / Unpublish`, `Delete` (with confirmation dialog)
- **Filters & Controls:**
  - Search by date or BS date string
  - Filter by status (`All`, `Published`, `Draft`)
  - Pagination (newest effective date first)

### 3.4 Add Daily Rate

- **Route:** `/admin/rates/new`
- **Form Fields:**
  1. **Date & Calendar Labels:**
     - `rateKey` (Date picker `YYYY-MM-DD`, required, defaults to today in `Asia/Kathmandu`)
     - `adDateLabel` (Text input, e.g., `December 16, 2026`, auto-formatted when date changes)
     - `adWeekday` (Text input, e.g., `Wednesday`, auto-formatted when date changes)
     - `bsDateLabel` (Text input, e.g., `३१ मंसिर २०८३`, required)
     - `bsWeekday` (Text input, e.g., `(बुधबार)`, required)
  2. **Gold 24K Rates (NPR):**
     - `gold24K.perTola` (Positive integer, e.g., `196200`)
     - `gold24K.per10Gram` (Positive integer, e.g., `168500`)
  3. **Silver Rates (NPR):**
     - `silver.perTola` (Positive integer, e.g., `2150`)
     - `silver.per10Gram` (Positive integer, e.g., `1842`)
  4. **Metadata:**
     - `status` (`"published"` | `"draft"`)
     - `remarks` (Optional internal note)
- **Form Actions:**
  - **Publish Rate** (saves with `status: "published"` and immediately updates landing page)
  - **Save as Draft** (saves with `status: "draft"`, hidden from landing page)
  - **Cancel**
- **Validation & Duplicate Handling:**
  - All 4 price fields must be positive numbers (`> 0`). Do **not** auto-overwrite Tola from 10g or vice versa (manual entry per Nepal market convention).
  - Enforce 1 record per calendar date (`rateKey`). If a record for that date already exists, alert the admin and provide a direct button to edit the existing record.

### 3.5 Edit Daily Rate

- **Route:** `/admin/rates/[id]/edit`
- Prepopulate all fields (`rateKey`, `adDateLabel`, `adWeekday`, `bsDateLabel`, `bsWeekday`, `gold24K`, `silver`, `status`, `remarks`).
- Allow editing prices, BS/AD labels, or switching status between `Draft` and `Published`.
- Trigger cache revalidation (`revalidatePath("/")`) upon saving.

### 3.6 Shop Info Settings (Optional / Footer Sync)

- **Route:** `/admin/settings`
- Allows updating the shop details shown in the landing page footer:
  - `shopName` (default: `"D Square Jewellers"`)
  - `tagline` (default: `"GOLD | SILVER | DIAMONDS"`)
  - `updateNotice` (default: `"Rates update once every morning based on daily market openings."`)
  - `address` (default: `"Kirtipur, Kathmandu"`)
  - `phones` (default: `"9851132038 | 9851044342"`)
  - `email` (default: `"dsquarejewellers2075@gmail.com"`)

---

## 4. MONGOOSE DATABASE SCHEMAS

### 4.1 `admins` Collection (`src/models/Admin.ts`)

```typescript
export interface IAdmin {
  _id: Types.ObjectId;
  name: string;
  email: string; // unique, lowercase
  passwordHash: string;
  role: "admin";
  isActive: boolean;
  createdAt: Date;
  updatedAt: Date;
}
```
