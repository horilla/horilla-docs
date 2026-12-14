# Outgoing Mail Configuration

Set up and manage the mail server connections the CRM uses to send outbound email.

## Introduction

The Outgoing Mail Configuration module is where email server connections for sending messages are created and maintained. Multiple configurations are supported, and connections can be made either to Microsoft Outlook / Office 365 through OAuth or to other mail servers through SMTP.

## Key Features and Functionalities

### 1. Outgoing Mail Configurations Overview

**Purpose:** view every configured outgoing mail server in one table.

- Navigate to **Settings → Mail → Outgoing Mail Server**.
- The table has three columns: **Email Host Username** (the sender address), **Type** (Outlook or Mail) and **Actions** (the management icons).
- The row buttons are Refresh Token and Login (Outlook servers), Send Test Mail, Edit and Delete. Edit and Delete show disabled for users without the change or delete permission, and the **Actions** column is hidden when no row has a button the user can use. Adding a server needs the add permission on mail servers.
- Use the search box to locate a specific configuration.
- Sort by **Email Host Username** or **Type** using the indicators in the column headers.

![Outgoing mail server list with email host username, type and actions columns](../assets/shots/outgoing-list.png)

*The outgoing mail configurations list.*

### 2. Creating a New Mail Configuration

**Purpose:** add a new outgoing mail server configuration.

1. Click **New**.
2. In the **Select Mail Server Type** modal, choose one of the two options:
   - **Outlook Mail Server** – Microsoft Azure / Office 365 using OAuth. Click **Select Outlook**.
   - **Other Mail Servers** – SMTP, Gmail, Yahoo or other servers. Click **Select Other**.

![Select Mail Server Type modal with Outlook and Other Mail Servers options](../assets/shots/outgoing-type.png)

*Choosing the mail server type.*

### 3. Configuring an Outlook Mail Server

**Purpose:** integrate a Microsoft Outlook or Office 365 account using OAuth.

Selecting Outlook opens the **Create Mail Configuration** form.

![Create Mail Configuration form for an Outlook outgoing mail server](../assets/shots/outgoing-outlook.png)

*The Outlook mail configuration form.*

#### Authentication credentials

- Client ID
- Outlook client secret
- Tenant ID
- Email Host Username
- Display Name
- Redirect URI

#### Endpoints

These fields are pre-populated:

| Endpoint | Default value |
| --- | --- |
| OAuth authorization endpoint | `https://login.microsoftonline.com/cor` |
| OAuth token endpoint | `https://login.microsoftonline.com/cor` |
| Microsoft Graph API endpoint | `https://graph.microsoft.com/v1.0` |

#### Additional options

- **Primary Mail Server** toggle.

Click **Save** to finalise the configuration.

### 4. Configuring Other Mail Servers

**Purpose:** set up an SMTP-based server such as Gmail, Yahoo or a custom server.

Selecting Other opens the **Outgoing Mail Server Configuration** form.

![Outgoing Mail Server Configuration form for an SMTP mail server](../assets/shots/outgoing-smtp.png)

*The SMTP mail server configuration form.*

#### Fields

| Group | Fields |
| --- | --- |
| Server connection details | Host, Port, Default From Mail, Email Host Username |
| Authentication and display | Display Name, App Password |
| Security settings (dropdowns) | Use TLS, Use SSL, Fail Silently |
| Additional options | Primary Mail Server toggle; Use dynamic display name toggle; Email Send Timeout in seconds (required) – the duration allowed for sending attempts |

Click **Save** to finalise the configuration.

::: tip Note
The guide does not state specific SMTP host names or port numbers for this form.
:::

### 5. Managing Existing Configurations

- Only one configuration can be the primary one. Setting a new configuration as primary removes the flag from the previous one, and the first configuration created becomes primary automatically.
- The row actions depend on the server type:
  - **Outlook:** Refresh token, Login Outlook, Send test mail, Edit, Delete.
  - **Other servers:** Send test mail, Edit, Delete.

## Best Practices

- Configure at least one mail server before trying to send email from the CRM.
- Designate one configuration as the Primary Mail Server for default operations.
- Keep at least one active outgoing server for your company. [Scheduled exports](/crm/functional/v1.0/settings/export-data) and [booking pages](/crm/functional/v1.0/settings/booking-pages) each choose the outgoing server they send through. A scheduled export records whether its last run succeeded or failed.
- For Outlook, complete the Azure AD app registration and permissions beforehand.
- For Gmail and similar providers, use app-specific passwords rather than the regular account password.
- Test each configuration after setup with the envelope (send test mail) icon.
- Store client secrets and passwords securely, using the visibility toggle only when needed.
- Review and update the configurations regularly.
