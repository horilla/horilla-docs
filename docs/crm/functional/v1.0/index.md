# CRM Documentation

Functional guide to Horilla CRM — sales, marketing, customer data, scheduling, analytics, automation, messaging and administration in a single open-source platform.

## What is Horilla CRM?

Horilla CRM is an open-source customer relationship management platform that brings sales, marketing, customer data, scheduling, analytics, automation and administration together in one system. This documentation covers the complete working cycle it supports, from capturing a lead through to managing deals and forecasting revenue.

## Integrated Platform Foundation

Every module shares a single workspace, so records, people and activity stay connected rather than siloed. Real-time notifications are delivered over WebSockets, and background processing is handled by Celery.

## Comprehensive Modules

The product is organised into functional areas. Each guide below describes the screens, fields, actions and workflows of its module.

### Sales

- [Leads](/crm/functional/v1.0/sales/leads) Lead capture and tracking, with a lead scoring engine, Web-to-Lead forms and Email to Record.
- [Campaigns](/crm/functional/v1.0/sales/campaigns) Marketing campaign planning and tracking.
- [Opportunities](/crm/functional/v1.0/sales/opportunities) Deal management, including big deal alerts and split revenue.
- [Forecast](/crm/functional/v1.0/sales/forecast) Revenue forecasting and target tracking.

### People

- [Accounts](/crm/functional/v1.0/people/accounts) Company records and their relationships.
- [Contacts](/crm/functional/v1.0/people/contacts) Individual people linked to accounts and deals.

### My Jobs

- [My Bookings](/crm/functional/v1.0/myjobs/bookings) Meetings booked through a public booking page, for hosts and participants.
- [Approval Jobs](/crm/functional/v1.0/myjobs/approval-jobs) Records waiting on the signed-in user for approval.
- [Review Jobs](/crm/functional/v1.0/myjobs/review-jobs) Records waiting on the signed-in user for review.

### Schedule

- [Calendar](/crm/functional/v1.0/schedule/calendar) Scheduling, with two-way Google Calendar sync.
- [Activities](/crm/functional/v1.0/schedule/activities) Tasks, calls, meetings and other follow-up work.

### Analytics

- [Reports](/crm/functional/v1.0/analytics/reports) Reporting with export to CSV, Excel, PDF and PNG.
- [Dashboards](/crm/functional/v1.0/analytics/dashboards) Live metric dashboards. Named ranges cover today, yesterday, this week and this month, plus a custom range.

### Mobile

- [Phone layout](/crm/functional/v1.0/mobile) Optional layout at `/m/` with My work, Agenda and Records.

### Settings

Each group below is one menu in the Settings sidebar, in the same order as the product.

#### General

- [Company Information](/crm/functional/v1.0/settings/company-information)
- [Users](/crm/functional/v1.0/settings/users)
- [Roles and Permissions](/crm/functional/v1.0/settings/roles-permissions)
- [Booking Pages](/crm/functional/v1.0/settings/booking-pages)

#### Base

- [Branches & Departments](/crm/functional/v1.0/settings/branches-and-departments)
- [Relationship Roles](/crm/functional/v1.0/settings/relationship-roles)
- [Scoring Rules](/crm/functional/v1.0/settings/scoring-rules)

#### Mail

- [Outgoing Mail Configuration](/crm/functional/v1.0/settings/outgoing-mail-configuration)
- [Incoming Mail Configuration](/crm/functional/v1.0/settings/incoming-mail-configuration)
- [Mail Template](/crm/functional/v1.0/settings/mail-template)
- [Inbox and Outbox](/crm/functional/v1.0/settings/inbox)

#### Integrations

- [Google Calendar Sync](/crm/functional/v1.0/settings/google-calendar-sync)
- [Meeting Integration](/crm/functional/v1.0/settings/meeting-integration)
- [Call Integration](/crm/functional/v1.0/settings/calls-integration)

#### Notifications

- [Notification Template](/crm/functional/v1.0/settings/notification-template)

#### Automations

- [Message Automations](/crm/functional/v1.0/settings/mail-and-notification)
- [Cadences](/crm/functional/v1.0/settings/cadences)
- [Workflow Rules](/crm/functional/v1.0/settings/automations)

#### Lead

- [Lead Stages](/crm/functional/v1.0/settings/lead-stage)
- [Lost Reasons](/crm/functional/v1.0/settings/lost-reasons)
- [Email to Record](/crm/functional/v1.0/settings/mail-to-lead)
- [Web to Lead](/crm/functional/v1.0/settings/web-to-lead)

#### Duplicate Control

- [Matching Rules](/crm/functional/v1.0/settings/matching-rules)
- [Duplicate Rules](/crm/functional/v1.0/settings/duplicate-rules)

#### Process Builder

- [Review Process](/crm/functional/v1.0/settings/review-process)
- [Approval Process](/crm/functional/v1.0/settings/approval-process)

#### WhatsApp

- [WhatsApp](/crm/functional/v1.0/settings/whatsapp)

#### Opportunity

- [Opportunity Stages](/crm/functional/v1.0/settings/opportunity-stage)
- [Opportunity Teams & Splits](/crm/functional/v1.0/settings/opportunity-teams-split)
- [Big Deal Alert](/crm/functional/v1.0/settings/big-deal-alert)

#### Field Management

- [Field Management](/crm/functional/v1.0/settings/field-management)

#### Theme Manager

- [Colour Theme](/crm/functional/v1.0/settings/colour-theme)

#### Data Management

- [Import Data](/crm/functional/v1.0/settings/import-data)
- [Export Data](/crm/functional/v1.0/settings/export-data)
- [Recycle Bin](/crm/functional/v1.0/settings/recycle-bin)

#### About System

- [Version Info](/crm/functional/v1.0/settings/version-info)

### My Settings

Per-user preferences that affect only the signed-in user.

- [Profile](/crm/functional/v1.0/mysettings/profile)
- [Product Tours](/crm/functional/v1.0/mysettings/product-tours)
- [Regional & Formatting](/crm/functional/v1.0/mysettings/regional-formatting)
- [Change Password](/crm/functional/v1.0/mysettings/change-password)
- [Login History](/crm/functional/v1.0/mysettings/login-history)
- [Holiday](/crm/functional/v1.0/mysettings/holiday)
- [Shift Hours](/crm/functional/v1.0/mysettings/shift-hours)
- [Google Calendar](/crm/functional/v1.0/mysettings/google-calendar) Shown when an administrator has enabled Google Calendar for the company.
- [Opportunity Team](/crm/functional/v1.0/mysettings/opportunity-teams) Shown when an administrator has enabled team selling for the company.
- [Short Keys](/crm/functional/v1.0/mysettings/short-keys)
- [Meeting](/crm/functional/v1.0/mysettings/google-calendar#meeting-accounts) Shown when an administrator has enabled meeting integration for the company.
- [Calls](/crm/functional/v1.0/settings/calls-integration) Shown when an administrator has enabled call integration for the company.

## Key Capabilities

### Flexible Visualisation

Records can be viewed as a **List**, **Kanban** board, **Card** grid, **Group By** breakdown, **Chart**, **Split** view, **Timeline** or **Oldest First**. Group By can expand the groups in view and continue as the user scrolls, and those groups support the same bulk actions as the list. A detail page edits its fields through **Edit Details**, which checks the form the same way a normal save does and shows each mistake under its field.

### Advanced Filtering and Customisation

- Multi-condition filters that can be saved and reused.
- Personalised column selection per list.
- Recently Viewed, Recently Created and Recently Modified tracking.

### Automation and Integration

- Message automations.
- Workflow rules.
- Sales cadences.
- WhatsApp accounts, templates, flows and bot rules. Incoming webhooks are accepted only when Meta's signature matches the account's app secret.
- Google Calendar synchronisation.
- Email to Record, which can create a Lead or a Contact from the Inbox.
- Web-to-Lead forms.
- Public booking pages.
- A Product Tour of Home and Leads, plus tours for the other main record screens. A step is skipped when it is not on the page.

### Robust Data Management

- Bulk update, delete and export.
- Export in multiple formats.
- Import with field mapping.
- Recycle Bin for deleted records.
- Audit trails.
- Duplicate detection and record merging.

### Real-Time Collaboration

- Live in-app notifications.
- Dashboard metrics that update in real time.
- Streaming activity feeds.

### Access Control and Security

- A four-layer permission model: model level, field level, row/owner level and role hierarchy. Users granted access to a record can act on it according to that grant.
- A company chooses the languages it offers. A user's language list is limited to those languages.
- Currency rates can refresh on a schedule, and each non-default currency can keep a dated history.
- Company-based multi-tenancy.
- User groups.
- Opportunity team access granted as Read/Write or Read-Only.
- Login history per user.

## Tailored Adaptability

The platform suits both small sales teams and multi-branch enterprises, and because it is open source it can be extended to fit requirements that the standard configuration does not cover.
