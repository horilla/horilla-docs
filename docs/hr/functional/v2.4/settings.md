# **Settings**

Settings is the control room of Horilla. It is where an administrator decides who can see and do what, how dates and money are shown, which departments and job titles exist, how email goes out, how each module's rules work, and which outside services Horilla talks to. It sits behind the gear icon in the top bar, not in the sidebar.

These pages cover every page of the 2.4.0 Settings menu, in the order of the menu on the left. Each page says where to find it, who can open it, what every field does and what changing it affects elsewhere. A screenshot's numbered list matches the red markers on it. Many Settings switches save the moment you click them, and some forms save as you pick a value, so read the **Careful** notes before you try anything on a live company. Some Settings pages also belong to a module with its own chapter: the [Employee chapter](/hr/functional/v2.4/employee) covers the badge prefix and the login and profile-edit switches, and the [Payroll chapter](/hr/functional/v2.4/payroll) covers payroll settings. They are mentioned here only where they matter.

::: info About these pages
Written for Horilla 2.4.0 (Docker image `horilla/horilla-hr:2.4.0`). The screenshots come from a demo workspace for a sample company, "Lakeside Works Inc.", with 35 employees. We opened each page as an administrator and as people with smaller roles, and we read the product code for what each setting really does. Nothing was saved while these pages were written: pages were opened, forms were opened or filled in, and then closed. Where a statement comes from the product code and was not run, the text says "read from the product code". Notes labelled **After 2.4.0** come from the source of 2 December 2026 and were not run; they describe changes made after the 2.4.0 release.
:::

## **Pages in this chapter**

| Page | Where | What it is for |
|---|---|---|
| [System Preferences](/hr/functional/v2.4/settings/system-preferences) | **Settings → General → System Preferences** | Defaults, formats, login and profile rules, languages |
| [Menu Access Restrictions](/hr/functional/v2.4/settings/menu-access) | **Settings → General → Menu Access Restrictions** | Which employees may use a short list of features |
| [Roles and Permissions](/hr/functional/v2.4/settings/roles-permissions) | **Settings → General → Roles and Permissions** | Roles, members and permissions |
| [Audit and History](/hr/functional/v2.4/settings/audit-history) | **Settings → General → Audit & History** | History tags and tracked records |
| [Companies](/hr/functional/v2.4/settings/companies) | **Settings → Organization → Companies** | Companies, head office and addresses |
| [Departments](/hr/functional/v2.4/settings/departments) | **Settings → Organization → Departments** | Departments and their managers |
| [Job Positions](/hr/functional/v2.4/settings/job-positions) | **Settings → Organization → Job Positions** | Positions grouped by department |
| [Job Roles](/hr/functional/v2.4/settings/job-roles) | **Settings → Organization → Job Roles** | Roles grouped by job position |
| [Weekly Off Days](/hr/functional/v2.4/settings/weekly-off-days) | **Settings → Organization → Weekly Off Days** | Days off every week for the whole company |
| [Email Servers](/hr/functional/v2.4/settings/email#email-servers) | **Settings → Email → Email Servers** | The outgoing (SMTP) mail server |
| [Email Templates](/hr/functional/v2.4/settings/email#email-templates) | **Settings → Email → Email Templates** | Saved email bodies |
| [Email Automations](/hr/functional/v2.4/settings/email#email-automations) | **Settings → Email → Email Automations** | Rules that send a template when a record changes |
| [Candidate Portal](/hr/functional/v2.4/settings/candidate-portal) | **Settings → Recruitment → Candidate Portal** | Let candidates follow their application |
| [Attendance Rules](/hr/functional/v2.4/settings/module-rules#attendance-rules) | **Settings → Attendance → Attendance Rules** | How people record attendance |
| [Leave Rules](/hr/functional/v2.4/settings/module-rules#leave-rules) | **Settings → Leave → Leave Rules** | Compensatory leave and past-date requests |
| [Encashment Settings](/hr/functional/v2.4/settings/module-rules#encashment-settings) | **Settings → Payroll → Encashment Settings** | Unit amounts and who may redeem leave |
| [Offboarding Rules](/hr/functional/v2.4/settings/module-rules#offboarding-rules) | **Settings → Offboarding → Offboarding Rules** | Resignation requests and the notice period |
| [Asset Rule](/hr/functional/v2.4/settings/module-rules#asset-rule) | **Settings → Assets → Asset Rule** | Fines on asset returns |
| [Color Theme](/hr/functional/v2.4/settings/color-theme) | **Settings → Appearance → Color Theme** | The main colour of the application |
| [Google Drive Backup](/hr/functional/v2.4/settings/integrations#google-drive-backup) | **Settings → Integrations → Google Drive Backup** | Scheduled backup to Google Drive |
| [LinkedIn](/hr/functional/v2.4/settings/integrations#linkedin) | **Settings → Integrations → LinkedIn** | Post job openings to LinkedIn |
| [LDAP](/hr/functional/v2.4/settings/sign-in-ldap#ldap) | **Settings → Integrations → LDAP** | Directory server settings |
| [Microsoft Sign-In](/hr/functional/v2.4/settings/sign-in-ldap#microsoft-sign-in) | **Settings → Integrations → Microsoft Sign-In** | Log in with a Microsoft work account |
| [Google Sign-In](/hr/functional/v2.4/settings/sign-in-ldap#google-sign-in) | **Settings → Integrations → Google Sign-In** | Log in with a Google Workspace account |
| [Google Meet](/hr/functional/v2.4/settings/integrations#google-meet) | **Settings → Integrations → Google Meet** | Meet links for interviews and meetings |
| [WhatsApp](/hr/functional/v2.4/settings/integrations#whatsapp) | **Settings → Integrations → WhatsApp** | WhatsApp Business messages |
| [Import Data](/hr/functional/v2.4/settings/master-data#import-data) | **Settings → Master Data → Import Data** | Bring records in from a file |
| [Import History](/hr/functional/v2.4/settings/master-data#import-history) | **Settings → Master Data → Import History** | Log of past imports |
| [Firma E-Signature](/hr/functional/v2.4/settings/e-signature) | **Settings → E-Signature → Firma E-Signature** | E-signature service (switched off in the latest source) |
| [Manage Tours](/hr/functional/v2.4/settings/product-tours) | **Settings → Product Tours → Manage Tours** | Guided tours for users |
| [Frequently Asked Questions](/hr/functional/v2.4/settings/faq) |  | Short answers to common Settings questions |

## **Open Settings and move around**

Settings is where administrators change how Horilla behaves for the whole company: who may do what, how dates and money are shown, which departments and job titles exist, and how each module works. It is not in the sidebar. It sits behind the gear icon in the top bar.

![Dashboard top bar with the gear icon and the company switcher](settings/media/settings-open-gear.png)

1. The gear icon
2. The company switcher

*The gear opens Settings. The switcher is the small building icon and only shows for people who may manage companies.*

### **Who sees the gear**

The gear appears only for people who hold at least one settings permission. On the demo workspace we checked four people:

| Person | Gear in the top bar | Company switcher | What the Settings page shows |
|---|---|---|---|
| Maya Chen (administrator) | Yes | Yes | Fourteen menu groups and every page described in this chapter |
| Tom Becker (finance and payroll lead) | Yes | No | A short menu (System Preferences, Attendance Rules, Leave Rules, Encashment Settings, Offboarding Rules). System Preferences shows only the Prefix and Currency settings. |
| Ravi Menon, Sofia Rossi | No | No | Nothing. If they type the address `/settings/` themselves, the page opens with an empty menu and only the "About" card with the Horilla version. |

Every Settings page checks the person's permission again when it opens. When Ravi, Sofia or Tom tried the Companies, Departments, Job Positions, Job Roles, Weekly Off Days, Menu Access Restrictions or Roles and Permissions address, Horilla sent them straight back to their dashboard. The Audit & History address opened for all three, but as an empty page with only the heading. Roles and Permissions is stricter than the rest: it is for superusers only, even if a person has every other permission.

### **The Settings page**

Click the gear. Horilla opens **Settings → General → System Preferences** first, because `/settings/` simply redirects there.

![Settings page with the notice bar, the search box, the menu groups and the page title](settings/media/settings-overview.png)

1. The company notice
2. The settings search
3. The menu groups
4. The page that is open

- **Menu groups (3).** The left menu is a list of groups that open one at a time when you click their title. The administrator sees fourteen: General, Organization, Email, Recruitment, Attendance, Leave, Payroll, Offboarding, Assets, Appearance, Integrations, Master Data, E-Signature and Product Tours (thirteen in the latest source, because the E-Signature app is switched off there; see [Firma E-Signature](/hr/functional/v2.4/settings/e-signature)). A group, and each page inside it, only shows when the person has the matching permission, and some groups appear only when their module is installed. These pages cover all of them, in the order of the menu.
- **Search (2).** Type a word such as `prefix` and a list of matching settings drops down, each with the group and page it lives on (for "prefix" it shows *Badge ID Prefix, General › System Preferences*). Click a result to jump to it.
- **Company notice (1).** The bar above the page tells you which company you are changing settings for. It reads **Company-specific settings** with the company name, or **Organisation settings** when "All Company" is selected.

### **What the company switcher changes**

The building icon opens a short list: **All Company** and one entry for each company (Lakeside Works Inc. is ticked). We switched to All Company on the Departments page and back again:

- the notice changed from "Company-specific settings: ... for the Lakeside Works Inc. company specifically" to "Organisation settings: You are currently setting these settings for all companies";
- the company name at the top of the left sidebar changed to "All Company".

The choice lives in your own session. It does not change anything for other people, and it is remembered only until you sign out. On System Preferences it decides **which company's value you are looking at and saving**. Read from the product code: the following values are kept per company, so you can give each company its own: Default Expire Days, Default Records Per Page (also per user), Prefix, Currency Symbol and Position, Date Format, Time Format, Work Information Tracking, Tracking Fields, Default Export Access and Enabled Languages. When All Company is selected, a Date Format or Time Format save is written to every company. Restrict Login Account and Restrict Profile Edit are not per company: there is a single setting for the whole installation, even though the page is open for one company.

Read from the product code: lists on the Organization pages (departments, job positions, job roles, weekly off days) also follow the selected company. The sample workspace has only one company, so we could not see a difference.

::: warning Careful
Many switches and Save buttons in Settings change the live setup the moment you use them. Roles and permissions save automatically as soon as you tick a box, and the Menu Access Restrictions form saves as soon as you pick a value. Nothing was saved while these pages were written; the screenshots show forms and dialogs that were opened and closed.
:::

## **Who can do what**

| Action | Needs |
|---|---|
| See the gear icon and the Settings menu | At least one settings permission. On the sample workspace the administrator saw fourteen groups, the finance and payroll lead saw five pages, and two ordinary employees saw nothing |
| Open System Preferences | The permission for the part you want; people without full rights see only the parts they hold (the payroll lead saw only Prefix and Currency) |
| Open Roles and Permissions | A superuser only, even if a person holds every other permission |
| Open Companies, Departments, Job Positions, Job Roles, Weekly Off Days and Menu Access Restrictions | The matching permission; others are sent back to their dashboard |
| Open Audit & History | Anyone signed in reaches the page, but without permission it is an empty page |
| Change or switch on an integration | The matching permission (the integration pages check different permissions; see each page) |
| Switch the company you are setting up | The company switcher, shown only to people who may manage companies; the choice lasts for your session |
