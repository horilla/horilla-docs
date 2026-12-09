# Notification Template

Create reusable notification templates tied to system models and reuse them in automation workflows.

## Overview

Notification Templates are reusable messages linked to a CRM model. Message Automations use them when the delivery channel is **Send as Notification**.

## Navigation

Go to **Settings → Notifications → Notification Template**.

![Navigating to the Notification Template page in Horilla CRM settings](../assets/shots/notification-template-1.png)

*Reaching the Notification Template page.*

## Notification Template List

The list page shows every template that has been created.

![Notification Templates list showing New Contact Assigned, New Account Assigned, Campaign Started, Deal Won and New Lead Assigned](../assets/shots/guide-notification-list.png)

*The notification template list.*

- **Information shown:** Template Title and Related Model.
- **Row actions:** Edit and Delete. Editing needs the change permission and creating needs the add permission, so a user with only the change permission can edit templates.
- **Available actions:** view templates, search templates and create a new template.

## Create Notification Template

1. Click **New** to open the Create Notification Template form.
2. Fill in the fields:
   - **Template Title** – the name of the template. It must be unique in the company; a duplicate shows “A notification template with this title already exists in this company.”
   - **Related Model** – the system model the template is associated with. Any available model can be selected from the list.

![Create Notification Template form with template title and related model fields](../assets/shots/notification-template-n-single.png)

*The Create Notification Template form.*

## Template Detail View

- Clicking a **Template Title** opens its detail view.
- The detail view is used to reach the template's configuration and its related information.

![Notification template detail view](../assets/shots/notification-template-n-detail.png)

*The template detail view.*

## Usage in Automation

On a message automation, choose **Send as Notification**. The **Notification Template** field then lists the templates whose related model matches the automation's module.

## Expected Behaviour

- Users can create notification templates.
- Templates can be associated with any available model.
- Created templates appear on the Notification Template page.
- Clicking a template title opens its detail view.
- Templates can be selected on a message automation that sends a notification.
