# WhatsApp

Connect a WhatsApp Business account, send approved templates, and answer chats with flows and bot rules.

## Overview

WhatsApp is a Settings section. An administrator connects one or more Meta WhatsApp Business accounts, then builds the messages those accounts can send. Message automations can use WhatsApp as a channel.

Go to **Settings → WhatsApp**. The section has four pages: **Accounts**, **Templates**, **Flows** and **Bot Rules**.

## Accounts

The list shows **Display Name**, **Whatsapp Number**, **Primary Account**, **Enable Bot**, **Is Active** and **Actions**. Actions include test connection, edit and delete.

![WhatsApp Accounts list with Horilla Support and Horilla Sales](../assets/shots/guide-whatsapp-accounts.png)

*WhatsApp Accounts with two saved accounts.*

Each account stores the connection to Meta:

- **Display Name** and **WhatsApp Number**.
- **Phone Number ID** and **Business Account ID**.
- **Access Token**, **Webhook Verify Token** and **App Secret**.
- **Graph API Version**, which defaults to `v21.0`.
- **Primary Account**, **Enable Bot** and an optional **Default Bot Rule**.

Use **Test Connection** on an account to check that Horilla can reach Meta with the saved token. An incoming webhook is accepted only when Meta's signature matches that account's app secret. A missing or mismatched signature is rejected.

## Templates

The list shows **Template Title**, **Template Name**, **Language Code**, **Category**, **Related Model** and **Actions**.

![WhatsApp Templates list with Deal Update for Opportunity and Lead Welcome for Lead](../assets/shots/guide-whatsapp-templates.png)

*WhatsApp Templates with two saved templates.*

A template is a message Meta has approved for the account. The form records the template title, the Meta template name, language code, category, sample body, components, the related CRM model, and the record fields used as variables. Sending uses the account the template belongs to.

## Flows

The list shows **Flow Title**, **Flow Name**, **Button Text**, **Account**, **Is Active** and **Actions**.

![WhatsApp Flows list with Quote Request on Horilla Support and Book a Demo on Horilla Sales](../assets/shots/guide-whatsapp-flows.png)

*WhatsApp Flows with two saved flows.*

A flow is a Meta WhatsApp Flow attached to an account and a related model. The record stores the flow title, the Meta flow, the flow name and the button text shown to the contact.

## Bot Rules

The list shows **Flow Name**, **Account**, **Trigger Type**, **Trigger Keywords**, **Is Active**, **Version** and **Actions**.

![Bot Rules list with After Hours Reply and Greeting Keywords](../assets/shots/guide-whatsapp-bots.png)

*Bot Rules with two saved rules.*

A bot rule answers a conversation without an agent. It belongs to one account and can be limited to a related model. The rule has a trigger type, trigger keywords, a version, and a retrigger cooldown with a unit (so the same person is not walked through the rule again immediately).

The rule is a graph of nodes and edges. One node is the start. A session remembers the conversation, the current node and any variables. A delayed step can resume later.

The bot rule builder opens from the rule name. It has the Horilla navbar with a back button, the rule name as title, a **Nodes** / **Diagram** layout switch and an **Add Node** button. Users who can view bot rules can open it read-only: the Add Node button and the edit and delete icons are hidden. The change permission on the bot rule is enough to add, edit and delete its nodes and edges. A rule has only one start node, and an edge that would close a loop in the flow is refused. In permission and settings lists the models are named with the WhatsApp prefix, such as WhatsApp Account and WhatsApp Bot Rule.

## Load default bot rules

Apps can ship ready-made bot rules. On the **Bot Rules** page, click **Load Bot Rule**, tick the rules you want in the dialog and confirm. Each is created with its nodes and edges, ready to edit. The Leads app ships one that creates a lead for a new WhatsApp number.

## Chats

- **Voice notes.** In a conversation, click the microphone to record, then stop to send, or cancel. A timer shows the length. A received audio message plays inside the chat. Recordings the WhatsApp service does not accept (webm or wav) are converted to a playable voice note before they are sent, which needs `ffmpeg` on the server.
- A conversation linked to a CRM record follows that record's access. Someone who cannot see the record cannot open the chat.
- A conversation with no live record needs the WhatsApp conversation permission.
- The API uses the same model permissions and stays inside the caller's company. An API client cannot create a WhatsApp record in, or move one to, another company.
- An empty inbox uses the shared empty state.

## Expected Behaviour

- Accounts, templates, flows and bot rules are listed, created, edited and deleted from Settings.
- A webhook without a valid signature does not create or update a message.
- Turning the bot on for an account does not reply until a bot rule is available to run.
