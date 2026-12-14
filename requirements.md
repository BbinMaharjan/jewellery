# SOFTWARE REQUIREMENTS SPECIFICATION (SRS)

# Jewellery Shop – Gold & Silver Rate Management Website

**Project Name:** Jewellery Rate Management System  
**Project Type:** Full-Stack Web Application  
**Version:** 1.0  
**Status:** Final Requirements  
**Target Market:** Nepal  
**Currency:** Nepalese Rupee (NPR)  
**Timezone:** Asia/Kathmandu (UTC+05:45)

---

# 1. PROJECT OVERVIEW

## 1.1 Introduction

Develop a modern, responsive jewellery shop website that allows customers to view the latest daily gold and silver rates.

The website will have two separate interfaces:

1. **Public Website:** Customers can view today's gold and silver prices, including prices per Tola and per 10 Grams.
2. **Admin Dashboard:** Authorized administrators can securely log in and add, edit, publish, and manage daily gold and silver rates.

All daily rates will be manually entered by the administrator and stored in MongoDB.

The public website will automatically display the latest published rates from the database.

## 1.2 Project Goals

- Provide customers with updated daily gold and silver rates.
- Display gold and silver prices in Tola and 10 Gram measurements.
- Allow administrators to manage rates without technical knowledge.
- Maintain historical daily rate records.
- Provide a premium and professional jewellery-themed website.
- Ensure a fast, secure, and mobile-friendly experience.

## 1.3 Scope Restrictions

This application is ONLY a gold and silver rate display and management system.

The following features are explicitly excluded:

- Jewellery product catalog.
- Product management.
- Shopping cart.
- Online purchasing.
- Checkout and payment integration.
- Customer registration and login.
- Order management.
- Inventory management.
- E-commerce functionality.

Do not implement these features.

---

# 2. TECHNOLOGY STACK

Use the following technologies:

| Technology           | Purpose                    |
| -------------------- | -------------------------- |
| Next.js (App Router) | Full-stack framework       |
| TypeScript           | Programming language       |
| Tailwind CSS         | Styling                    |
| Shadcn UI            | UI components              |
| MongoDB Atlas        | Database                   |
| Mongoose             | MongoDB ODM                |
| Auth.js              | Admin authentication       |
| React Hook Form      | Form management            |
| Zod                  | Validation                 |
| Lucide React         | Icons                      |
| Recharts             | Optional historical charts |
| Vercel               | Deployment                 |

## 2.1 Technical Requirements

- Use the latest stable Next.js version compatible with the selected dependencies.
- Use the App Router.
- Use TypeScript throughout the application.
- Follow reusable component architecture.
- Use Server Components by default.
- Use Client Components only when interactivity is required.
- Use Next.js Route Handlers for backend APIs.
- Use environment variables for sensitive configurations.
- Use Mongoose models for database operations.
- Follow clean code and separation of concerns.

---

# 3. USER ROLES

The application will have two types of users.

## 3.1 Public Customer

Customers do not need an account.

They can:

- View the homepage.
- View today's gold rates.
- View today's silver rates.
- View prices per Tola.
- View prices per 10 Grams.
- View the last updated date and time.
- View historical rates.
- View jewellery shop information.
- Contact the jewellery shop.

Customers cannot create, edit, or delete any rate information.

## 3.2 Administrator

Administrators must authenticate before accessing the admin dashboard.

They can:

- Log in.
- View the dashboard.
- Add daily gold and silver rates.
- Edit existing daily rates.
- Publish or unpublish rate records.
- View historical records.
- Search and filter rate records.
- Manage shop information.
- Log out.

Public administrator registration must not be available.

---

# 4. PUBLIC WEBSITE REQUIREMENTS

## 4.1 Homepage

The homepage should have a clean, premium, jewellery-themed design.

### Section 1: Header

Include:

- Jewellery shop logo.
- Jewellery shop name.
- Home.
- Gold & Silver Rates.
- Rate History.
- About Us.
- Contact Us.

The navigation should be responsive and include a mobile menu.

### Section 2: Hero Section

Create an elegant hero section with:

- Jewellery-related background image or visual.
- Shop name.
- Short introductory text.
- A call-to-action button to view today's rates.

Example heading:

"Today's Gold & Silver Rates"

Example description:

"Stay updated with the latest gold and silver prices. View daily market rates in Tola and 10 Gram measurements."

### Section 3: Today's Gold Rate

Display gold rates in a visually attractive card or table layout.

Gold categories:

- 24K Gold
- 22K Gold

Required information:

| Gold Type |   Per Tola | Per 10 Gram |
| --------- | ---------: | ----------: |
| 24K Gold  | NPR XX,XXX |  NPR XX,XXX |
| 22K Gold  | NPR XX,XXX |  NPR XX,XXX |

Prices must come dynamically from the latest published database record.

### Section 4: Today's Silver Rate

Display the silver price.

| Silver Type |  Per Tola | Per 10 Gram |
| ----------- | --------: | ----------: |
| Silver      | NPR X,XXX |   NPR X,XXX |

### Section 5: Rate Information

Display:

- Rate effective date.
- Last updated date and time.
- Currency (NPR).
- Measurement units.
- A rate disclaimer.

Example:

"Rates are provided for informational purposes and may change according to market conditions. Please contact the shop to confirm the final applicable price."

### Section 6: Historical Rate Preview

Show a few recent published records.

Include:

- Date.
- 24K gold price.
- 22K gold price.
- Silver price.
- View all historical rates link.

### Section 7: About the Shop

Display:

- Shop introduction.
- Short description.
- Shop image (optional).

### Section 8: Contact Information

Display:

- Shop address.
- Contact number.
- Email address.
- Facebook link.
- Instagram link.
- Google Maps link (optional).

### Section 9: Footer

Include:

- Shop logo.
- Shop name.
- Navigation links.
- Contact details.
- Social media links.
- Copyright information.

---

# 5. HISTORICAL RATE PAGE

Route: `/rates/history`

Customers should be able to view previously published daily rates.

## Functional Requirements

- Display historical gold and silver rates.
- Show the newest date first.
- Include pagination.
- Search rates by date.
- Filter by date range.
- Display 24K gold, 22K gold, and silver.
- Display both Tola and 10 Gram prices.
- Show only published records.

Suggested table:

| Date       | 24K Gold/Tola | 22K Gold/Tola | Silver/Tola |
| ---------- | ------------: | ------------: | ----------: |
| 2026-12-10 |    NPR XX,XXX |    NPR XX,XXX |   NPR X,XXX |
| 2026-12-09 |    NPR XX,XXX |    NPR XX,XXX |   NPR X,XXX |

A user should be able to view all measurement prices for a particular date.

---

# 6. ADMIN DASHBOARD REQUIREMENTS

Admin routes must be protected.

## 6.1 Admin Login

Route: `/admin/login`

Login fields:

- Email.
- Password.
- Remember me (optional).
- Login button.

Requirements:

- Validate email and password.
- Display appropriate error messages.
- Secure authentication.
- Password hashing.
- Secure session handling.
- Redirect authenticated administrators to the dashboard.
- Prevent unauthorized access.

Do not implement public admin registration.

Create an initial administrator using a secure database seed script or controlled setup process.

## 6.2 Admin Dashboard

Route: `/admin/dashboard`

The dashboard should provide an overview of daily rate management.

### Dashboard Summary Cards

Display:

1. Today's 24K gold rate per Tola.
2. Today's 22K gold rate per Tola.
3. Today's silver rate per Tola.
4. Total published rate records.

### Additional Information

- Latest rate date.
- Last updated date and time.
- Recent rate updates.
- Quick action to add today's rate.
- Quick action to view historical rates.

If no rate exists for today, display a clear message and an Add Today's Rate action.

## 6.3 Daily Rate Management

Route: `/admin/rates`

Display all daily rate records.

Table columns:

- Date.
- 24K Gold per Tola.
- 24K Gold per 10 Gram.
- 22K Gold per Tola.
- 22K Gold per 10 Gram.
- Silver per Tola.
- Silver per 10 Gram.
- Status.
- Last Updated.
- Actions.

Actions:

- View.
- Edit.
- Publish/Unpublish.
- Delete (with confirmation).

Additional functionality:

- Search by date.
- Date range filtering.
- Pagination.
- Sort by date.
- Status filtering.

## 6.4 Add Daily Rate

Route: `/admin/rates/new`

Create a user-friendly form.

### Form Fields

**General Information**

- Rate Date (required).
- Publication Status (Draft / Published).

**Gold Rates**

24K Gold:

- Price per Tola.
- Price per 10 Gram.

22K Gold:

- Price per Tola.
- Price per 10 Gram.

**Silver Rates**

- Price per Tola.
- Price per 10 Gram.

**Additional Information**

- Remarks (optional).

### Form Actions

- Save as Draft.
- Publish.
- Cancel.

### Validation Rules

- Date is required.
- All rate fields are required.
- Prices must be valid positive numbers.
- Negative values are not allowed.
- Empty prices are not allowed.
- Only one daily rate record per date is allowed.
- If the selected date already exists, show an appropriate message and provide an option to edit that record.
- Validate data on both client and server.

## 6.5 Edit Daily Rate

Route: `/admin/rates/[id]/edit`

Requirements:

- Load the existing record.
- Prepopulate all form fields.
- Allow administrators to update prices.
- Allow publication status changes.
- Validate changes.
- Update the database.
- Preserve original creation date.
- Record the last update timestamp.

## 6.6 Rate Publishing

Each daily rate record must have a publication status:

- Draft.
- Published.

Rules:

- Draft records must never appear on the public website.
- Published records are visible to customers.
- Administrators can unpublish an existing record.
- Only published records are available through public rate APIs.
- Publishing a newer date should make it the latest public rate.
- Publishing an older date must not replace a newer published rate.

## 6.7 Shop Settings

Route: `/admin/settings`

Allow administrators to manage:

- Shop name.
- Logo.
- Shop address.
- Contact number.
- Email.
- Facebook URL.
- Instagram URL.
- Google Maps URL.
- About shop description.

These details should be stored in MongoDB and displayed on the public website.

---

# 7. DATABASE DESIGN

Use MongoDB with Mongoose.

Create the following collections.

## 7.1 Admin Collection

Collection: `admins`

```typescript
interface Admin {
  _id: ObjectId;
  name: string;
  email: string;
  password: string;
  role: "admin";
  isActive: boolean;
  createdAt: Date;
  updatedAt: Date;
}
```

Requirements:

- Email must be unique.
- Password must be securely hashed.
- Admin accounts must have an active/inactive status.
- Do not store plain-text passwords.

## 7.2 Daily Rates Collection

Collection: `dailyRates`

```typescript
interface DailyRate {
  _id: ObjectId;

  date: Date;

  gold: {
    gold24K: {
      perTola: number;
      per10Gram: number;
    };

    gold22K: {
      perTola: number;
      per10Gram: number;
    };
  };

  silver: {
    perTola: number;
    per10Gram: number;
  };

  status: "draft" | "published";

  remarks?: string;

  createdBy: ObjectId;
  updatedBy?: ObjectId;

  createdAt: Date;
  updatedAt: Date;
}
```

### Database Constraints

- Create a unique index for the normalized rate date.
- Prices must be positive numbers.
- Date should be normalized to Nepal's local calendar date.
- Maintain createdAt and updatedAt timestamps.
- createdBy must reference an administrator.
- updatedBy should reference the administrator who last modified the record.

Important:

Store the effective rate date consistently. Do not allow UTC timezone conversion to shift a Nepal calendar date into the previous or next day.

Use `Asia/Kathmandu` when handling dates and displaying timestamps.

## 7.3 Shop Settings Collection

Collection: `shopSettings`

```typescript
interface ShopSettings {
  _id: ObjectId;

  shopName: string;
  logo?: string;

  address: string;
  phone: string;
  email?: string;

  facebookUrl?: string;
  instagramUrl?: string;
  googleMapsUrl?: string;

  aboutDescription?: string;

  updatedAt: Date;
}
```

Use a single settings document for the shop.

---

# 8. RATE MANAGEMENT BUSINESS LOGIC

## 8.1 Daily Rate Workflow

1. Administrator logs in.
2. Opens the dashboard.
3. Selects Add Daily Rate.
4. Selects the effective date.
5. Enters all gold and silver prices.
6. Chooses Draft or Published.
7. Submits the form.
8. Backend validates all submitted values.
9. Backend checks for an existing record for the selected date.
10. If a duplicate exists, return a conflict response.
11. Otherwise, create a new record.
12. If published, it becomes eligible for public display.
13. Public website retrieves the latest published rate.

## 8.2 Latest Published Rate Logic

The public website must retrieve the record with the latest effective date where status is `published`.

Example:

If the database contains:

| Date        | Status    |
| ----------- | --------- |
| December 8  | Published |
| December 9  | Published |
| December 10 | Draft     |

The public website must display December 9 rates.

When December 10 is published, the website must display December 10 rates.

Editing an older record must never automatically replace a newer published rate.

## 8.3 Historical Record Management

- Never automatically overwrite historical records.
- Every date must have one rate record.
- Admin edits should update the existing record for that date.
- Draft records must not be shown publicly.
- Unpublished records must not be shown publicly.
- Historical public records must be ordered by effective date descending.

## 8.4 Measurement Conversion

Nepal standard conversion:

- 1 Tola = 11.6638 grams.
- 10 Grams = approximately 0.8573 Tola.

For the initial version, administrators will manually enter both Tola and 10 Gram prices.

Do not automatically calculate or overwrite one price from the other.

This is important because the shop may want to enter the officially applicable rates directly.

---

# 9. API REQUIREMENTS

Use Next.js Route Handlers.

Base path: `/api`

## 9.1 Authentication APIs

| Method | Endpoint           | Description           |
| ------ | ------------------ | --------------------- |
| POST   | `/api/auth/login`  | Admin login           |
| POST   | `/api/auth/logout` | Admin logout          |
| GET    | `/api/auth/me`     | Current admin details |

Use Auth.js-compatible authentication and secure sessions.

## 9.2 Public Rate APIs

| Method | Endpoint                  | Description                    |
| ------ | ------------------------- | ------------------------------ |
| GET    | `/api/rates/today`        | Get latest published rates     |
| GET    | `/api/rates/history`      | Get published historical rates |
| GET    | `/api/rates/history/[id]` | Get a specific published rate  |

Public APIs must never expose draft or unpublished rates.

## 9.3 Admin Rate APIs

| Method | Endpoint                       | Description               |
| ------ | ------------------------------ | ------------------------- |
| GET    | `/api/admin/rates`             | List all rate records     |
| GET    | `/api/admin/rates/[id]`        | Get a specific record     |
| POST   | `/api/admin/rates`             | Create a rate record      |
| PUT    | `/api/admin/rates/[id]`        | Update a rate record      |
| PATCH  | `/api/admin/rates/[id]/status` | Update publication status |
| DELETE | `/api/admin/rates/[id]`        | Delete a record           |

All admin endpoints must require authenticated administrator access.

## 9.4 Shop Settings APIs

| Method | Endpoint              | Description                 |
| ------ | --------------------- | --------------------------- |
| GET    | `/api/settings`       | Get public shop information |
| PUT    | `/api/admin/settings` | Update shop information     |

## 9.5 API Response Format

Use a consistent response structure.

Success example:

```json
{
  "success": true,
  "message": "Rate created successfully",
  "data": {}
}
```

Error example:

```json
{
  "success": false,
  "message": "A rate record already exists for this date",
  "errors": {}
}
```

Use appropriate HTTP status codes:

- 200: Successful request.
- 201: Resource created.
- 400: Validation error.
- 401: Unauthorized.
- 403: Forbidden.
- 404: Resource not found.
- 409: Duplicate record.
- 500: Internal server error.

---

# 10. UI/UX DESIGN REQUIREMENTS

## 10.1 Design Direction

Create a premium, elegant, modern jewellery-themed design.

Suggested colors:

- Primary: Metallic Gold (#C9A227).
- Secondary: Dark Charcoal (#171717).
- Background: Warm Ivory (#FAF8F2).
- Surface: White (#FFFFFF).
- Text: Dark Gray (#333333).

Use these as design references, not strict limitations.

### Design Principles

- Premium and minimal visual style.
- Clear typography.
- Excellent readability.
- Consistent spacing.
- Subtle shadows.
- Elegant gold accents.
- Smooth interactions.
- Mobile-first responsive design.

Avoid excessive animations, gradients, and decorative elements that reduce readability.

## 10.2 Public Website Design

The daily rate section must be the main focus of the homepage.

Customers should be able to identify the latest gold and silver prices immediately without scrolling through unnecessary content.

Use separate cards or clearly organized tables for gold and silver.

Make prices visually prominent.

Display currency formatting consistently, such as:

`NPR 245,000`

## 10.3 Admin Dashboard Design

Use a professional dashboard layout.

Include:

- Sidebar navigation.
- Top navigation bar.
- Dashboard summary cards.
- Tables.
- Search and filters.
- Forms.
- Confirmation dialogs.
- Toast notifications.

The admin interface should prioritize simplicity and usability.

---

# 11. APPLICATION ROUTING

## Public Routes

| Route                 | Purpose                  |
| --------------------- | ------------------------ |
| `/`                   | Homepage                 |
| `/rates`              | Gold and silver rates    |
| `/rates/history`      | Historical rates         |
| `/rates/history/[id]` | Specific historical rate |
| `/about`              | Shop information         |
| `/contact`            | Contact information      |

## Admin Routes

| Route                    | Purpose         |
| ------------------------ | --------------- |
| `/admin/login`           | Admin login     |
| `/admin/dashboard`       | Admin overview  |
| `/admin/rates`           | Rate management |
| `/admin/rates/new`       | Add daily rate  |
| `/admin/rates/[id]/edit` | Edit daily rate |
| `/admin/settings`        | Shop settings   |

Protect all admin routes except the login page.

---

# 12. PERFORMANCE AND CACHING

- Use Server Components for public pages where possible.
- Optimize images using Next.js Image.
- Use database indexes for date-based queries.
- Paginate historical records.
- Avoid unnecessary database queries.
- Use caching for public rate information.
- Invalidate or refresh cached public data after publishing, editing, or unpublishing rates.
- Ensure that customers see updated prices without requiring a long cache wait.

Do not use permanently cached data for the latest rates.

---

# 13. SECURITY REQUIREMENTS

- Hash passwords using a secure password hashing algorithm.
- Use secure HTTP-only cookies for authentication sessions.
- Apply authentication checks on the server.
- Protect every admin API endpoint.
- Validate all input using Zod.
- Prevent unauthorized database modifications.
- Add rate limiting to login endpoints.
- Never expose database credentials to the frontend.
- Use environment variables.
- Do not expose stack traces or sensitive server errors.
- Prevent public admin registration.
- Validate uploaded logo files if image upload is implemented.
- Enforce HTTPS in production.

---

# 14. NON-FUNCTIONAL REQUIREMENTS

## Performance

- Fast initial page loading.
- Optimized images and assets.
- Efficient database queries.
- Responsive interactions.

## Responsiveness

Support:

- Desktop.
- Laptop.
- Tablet.
- Android mobile.
- iPhone.

## SEO

Implement:

- Page titles.
- Meta descriptions.
- Open Graph metadata.
- Semantic HTML.
- Sitemap.
- Robots.txt.
- Search-engine-friendly public routes.

## Accessibility

- Accessible forms.
- Proper labels.
- Keyboard navigation.
- Appropriate color contrast.
- Descriptive image alt text.

---

# 15. ERROR HANDLING

Handle the following cases:

- Invalid admin credentials.
- Expired sessions.
- Unauthorized access.
- Duplicate rate dates.
- Invalid prices.
- Missing rate information.
- Database connection failures.
- Network failures.
- Failed rate updates.
- Missing historical records.

Display meaningful error messages.

Provide loading states, empty states, and success notifications throughout the application.

---

# 16. TESTING REQUIREMENTS

Test the following scenarios.

### Authentication

- Valid admin login.
- Invalid admin login.
- Logout.
- Protected admin routes.
- Unauthorized API requests.

### Daily Rate Management

- Create a new rate.
- Edit an existing rate.
- Save as draft.
- Publish a rate.
- Unpublish a rate.
- Attempt duplicate date creation.
- Submit invalid prices.
- Delete a record with confirmation.

### Public Website

- Display the latest published rate.
- Do not display draft rates.
- Do not display unpublished rates.
- Display historical rates.
- Verify Tola and 10 Gram prices.
- Verify the correct effective date.
- Verify updates appear after publication.

### Responsive Testing

- Desktop.
- Tablet.
- Mobile.

---

# 17. DEVELOPMENT PHASES

## Phase 1: Project Initialization

- Initialize Next.js.
- Configure TypeScript.
- Configure Tailwind CSS.
- Install Shadcn UI.
- Configure MongoDB.
- Set up the project folder structure.
- Configure environment variables.

## Phase 2: Database and Backend

- Create Mongoose connection.
- Create Admin model.
- Create DailyRate model.
- Create ShopSettings model.
- Implement authentication.
- Implement rate management APIs.
- Implement validation and error handling.

## Phase 3: Admin Dashboard

- Create login page.
- Create dashboard layout.
- Create dashboard summary cards.
- Create rate listing page.
- Create add rate form.
- Create edit rate form.
- Implement publishing functionality.
- Create shop settings page.

## Phase 4: Public Website

- Create homepage.
- Create header and footer.
- Create hero section.
- Create gold rate section.
- Create silver rate section.
- Create historical rates page.
- Create about and contact pages.
- Implement responsive design.

## Phase 5: Testing and Deployment

- Test all application features.
- Test authentication and security.
- Test database operations.
- Test responsive layouts.
- Optimize performance.
- Configure production environment.
- Deploy to Vercel.
- Connect production MongoDB Atlas.

---

# 18. ACCEPTANCE CRITERIA

The project is considered complete when:

1. The public website displays the latest published gold and silver rates.
2. Gold rates include 24K and 22K categories.
3. Silver rates are displayed correctly.
4. All rates are displayed per Tola and per 10 Grams.
5. The administrator can log in securely.
6. The administrator can add daily rates.
7. The administrator can edit existing daily rates.
8. The administrator can save unpublished drafts.
9. The administrator can publish and unpublish rates.
10. The system prevents duplicate daily records.
11. Historical records are maintained.
12. Customers can view historical published rates.
13. Editing an older record does not replace the latest rate.
14. Shop information is manageable through the admin panel.
15. All admin routes and APIs are protected.
16. The website works correctly on desktop and mobile.
17. Production deployment works with MongoDB Atlas.

---

# 19. EXPECTED FINAL DELIVERABLES

The completed project must include:

- Fully functional Next.js application.
- Responsive customer-facing website.
- Secure administrator login.
- Admin dashboard.
- Daily gold and silver rate management.
- Historical rate management.
- MongoDB database integration.
- API implementation.
- Input validation.
- Error handling.
- Environment configuration example (`.env.example`).
- Database seed script for initial admin creation.
- README with installation and setup instructions.
- Production deployment instructions.

---

# 20. INSTRUCTIONS FOR OPENCODE

Use this document as the primary source of truth for project implementation.

Follow these instructions:

1. Read and understand the entire SRS before implementation.
2. Build the application using the specified technology stack.
3. Follow a clean, maintainable, scalable folder structure.
4. Implement reusable components instead of duplicating UI code.
5. Keep business logic separate from UI components.
6. Use TypeScript types and interfaces properly.
7. Use Zod for both client-side and server-side validation.
8. Protect admin routes and APIs at the server level.
9. Follow the database structure and business rules described in this document.
10. Implement proper loading, empty, success, and error states.
11. Ensure public pages only display published rates.
12. Ensure the latest published effective date determines the displayed rate.
13. Handle Nepal timezone correctly.
14. Do not introduce unnecessary dependencies.
15. Do not implement features outside the defined project scope.

### Development Approach

Implement the application in logical phases.

After completing each phase:

- Verify the implementation.
- Run TypeScript checks.
- Run linting.
- Fix errors before moving forward.
- Test the implemented functionality.

Do not create only static UI mockups. All primary functionality must be connected to the backend and MongoDB.

Use realistic sample data only for development and testing.

Do not hardcode production gold or silver prices.

### Final Instruction

Build a complete, production-ready Jewellery Gold & Silver Rate Management Website using Next.js, TypeScript, Tailwind CSS, Shadcn UI, MongoDB, and Mongoose.

The primary focus is a beautiful customer-facing website for displaying daily rates and a secure admin dashboard for managing those rates.

Keep the implementation simple, professional, maintainable, and scalable.
