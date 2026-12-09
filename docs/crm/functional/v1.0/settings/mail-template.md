# Mail Template

Create and manage reusable, pre-formatted email templates for CRM records.

## Introduction

The Mail Template module is used to create and manage reusable email templates for CRM records such as Leads, Contacts and Opportunities. Templates supply pre-formatted content so that routine communication can be sent more quickly.

## Key Features and Functionalities

### 1. Mail Templates Overview

**Purpose:** bring every mail template together in one place for management.

- Navigate to **Settings → Mail → Mail Template**.
- The list shows the **Template title** and the **Related Model**, both of which are sortable, plus an **Actions** column with Edit and Delete icons.
- A search function helps locate a particular template.
- The **New** button in the top right creates a template.

![Mail template list view with template title, related model and action icons](../assets/shots/mail-templates-list.png)

*The mail templates list.*

### 2. Creating a New Mail Template

**Purpose:** build reusable templates for the different CRM entities.

1. Click **New** to open the **Create Mail Template** modal.
2. Complete the form fields described below.
3. Click **Save Template** to finish.

![Create Mail Template modal with title, subject, related model and body fields](../assets/shots/mail-template-create.png)

*The Create Mail Template modal.*

| Field | Description |
| --- | --- |
| Template title | A descriptive name for the template. It must be unique in the company; a duplicate shows “A mail template with this title already exists in this company.” on the form. |
| Subject | The subject line of the email. |
| Related Model | Optional dropdown identifying the CRM entity type the template belongs to. The options include Lead, Contact and Opportunity among others. |
| Body | A rich text editor with formatting tools for the message content. |

### 3. Managing Existing Templates

**Purpose:** edit or delete templates that already exist. Editing needs the change permission and creating needs the add permission, so a user with only the change permission can edit templates.

- **Edit** icon – change the template's content and settings.
- **Delete** icon – remove the template permanently.

![Edit Mail Template modal for Contact Follow-up, with subject, related model and body](../assets/shots/mail-template-edit.png)

*Managing an existing template.*

### 4. Template Detail View (Preview)

**Purpose:** preview the template as it will be rendered.

- Click any template record to open its detail view.
- A modal shows a full visual preview of the template. Template variables are displayed in their placeholder form.

![Mail template preview modal showing the rendered template with placeholder variables](../assets/shots/mail-template-preview.png)

*The template preview.*
