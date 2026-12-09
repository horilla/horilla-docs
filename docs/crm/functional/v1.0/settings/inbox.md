# Inbox and Outbox

Read mail the CRM has fetched, and review mail it has sent.

## Overview

Both lists live under **Settings → Mail**, next to the outgoing server, the incoming server and mail templates.

## Inbox

Go to **Settings → Mail → Inbox**. The description is “Review emails fetched from your incoming mailboxes.” With no fetched mail, the page shows “Nothing to show yet. Please add your Incoming Mails.”

![Inbox page with the empty state Nothing to show yet. Please add your Incoming Mails.](../assets/shots/guide-inbox.png)

*Inbox. Search and the filter sit at the top. The list is empty until mail is fetched.*

[Email to Record](/crm/functional/v1.0/settings/mail-to-lead) uses this inbox. A matching message can create a Lead or a Contact.

## Outbox

Go to **Settings → Mail → Outbox**. The description is “Review the emails sent from the system.” Columns are **Send To**, **Subject**, **Mail Status**, **From**, **Sent By** and **Sent At**, with **Actions**. A checkbox and **Select** sit above the rows. **Select** shows the number of rows.

A mail sent to an address that does not exist is shown with the status **Bounced**. The system marks it when the recipient's mail server rejects the mailbox, or when a bounce notice from the mail server is read. Bounce notices are kept out of the Inbox. **Sent By** and **Sent At** are also filled for bounced and failed mails; for a failed mail, Sent At is the time of the attempt.

A draft row offers **Send Email** and **Delete**. **Sent By** and **Sent At** stay blank until the mail is sent.

![Outbox list with Send To, Subject, Mail Status, From, Sent By, Sent At and Actions. The row is a draft from support@horilla.com.](../assets/shots/guide-outbox.png)

*Outbox. The draft is addressed to anjali.pillai@farmsteadindiaproduce.com and sent from support@horilla.com.*
