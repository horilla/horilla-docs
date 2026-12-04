# **Frequently Asked Questions**

Short answers to questions that come up often about Settings.

## **Why can't I see the gear icon?**
The gear shows only for people who hold at least one settings permission. Ask an administrator to give you the role that matches the pages you need. Typing `/settings/` yourself opens an empty Settings page with only the version card.

## **Do Settings apply to the whole company or to one company?**
Many values are kept per company, such as the date and time format, currency, prefix, default export access and enabled languages (read from the product code). Restrict Login Account and Restrict Profile Edit are global. The notice bar at the top of the page tells you which company you are changing.

## **What does Menu Access Restrictions actually restrict?**
The page title says "Default Accessibility" and the search hint says it hides menu items. In practice it limits what employees see in employee lists, profile pages, some dashboard charts and the birthday list. See [Menu Access Restrictions](/hr/functional/v2.0/settings/menu-access).

## **Where are the Google and Microsoft sign-in buttons?**
They appear only after you configure and enable those integrations. The login page of the sample workspace had no sign-in buttons when we checked it signed out. See [Microsoft Sign-In](/hr/functional/v2.0/settings/sign-in-ldap#microsoft-sign-in) and [Google Sign-In](/hr/functional/v2.0/settings/sign-in-ldap#google-sign-in).

## **Can I back up to Google Drive from 2.4.0?**
We could not make it complete. The backup job reads a setting the data model no longer has, and nothing fills in the authorisation tokens (read from the product code). Plan another way to back up until this is fixed. See [Google Drive Backup](/hr/functional/v2.0/settings/integrations#google-drive-backup).

## **Does LDAP sign my staff in?**
The page talks about signing in and syncing, but the sign-in backend is switched off in 2.4.0 (read from the product code). See [LDAP](/hr/functional/v2.0/settings/sign-in-ldap#ldap).

## **What happens if I delete an email template?**
Delete is a link, and the delete also removes the email automations that use that template (read from the product code). Check the automations list first. See [Email Templates](/hr/functional/v2.0/settings/email#email-templates).

## **I turned on IP restriction and now nobody can check in**
Enabling the IP restriction with an empty list blocks every check-in from the browser (read from the product code). Add the allowed addresses before you turn it on. See [Attendance Rules](/hr/functional/v2.0/settings/module-rules#attendance-rules).

## **Which Settings save instantly?**
Switches and a few forms save when you click them. Roles and permissions save as soon as you tick a box, and clicking a role name makes it editable and saves automatically. Menu Access Restrictions saves as soon as you pick a value. Treat every Settings control as live.
