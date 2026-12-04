# **System Preferences**

**System Preferences** holds the company-wide defaults: how many rows a list shows, how dates and money are written, which languages are offered and a few switches that affect every employee. The gear icon opens this page first.

**Where:** Settings → General → System Preferences (`/settings/system-preferences-view/`). The gear icon opens this page.

**Who:** Each block shows only to people with the matching permission, so the page looks different for different people (see the table above). The administrator sees everything. The "About" card at the bottom shows to every signed-in user.

The page is split into cards. This section covers every item. The five switches and the Prefix are also explained, with screenshots, in the [Employee chapter](/hr/functional/v2.4/employee): see [Settings that affect employees](/hr/functional/v2.4/employee).

![System Preferences with General Defaults and Formatting and Localization](media/settings-system-preferences.png)

1. Default Expire Days
2. Default Records Per Page
3. Currency Symbol and Position
4. Date Format
5. Time Format

Each row has its own **Save** button. Save only the row you changed.

## **General Defaults**

| Setting | What it does | Allowed values and default |
|---|---|---|
| **Default Expire Days** | How many days a new announcement stays active when its author does not set an expiry date. | A whole number, 0 or more. The sample company has 30. Kept per company. |
| **Default Records Per Page** | How many rows list views show on one page. | A whole number, 1 or more (required). The sample shows 50. It is your own preference for the selected company; changing it does not change other people's lists (read from the product code). |

## **Formatting and Localization**

| Setting | What it does | Allowed values and default |
|---|---|---|
| **Prefix** | Text put in front of every new badge ID (the sample company uses `LW-`). | Up to 5 characters, required. See the [Employee chapter](/hr/functional/v2.4/employee). |
| **Currency Symbol** | The symbol shown next to money amounts, such as `$` or the euro sign. It is part of the Payroll settings for the company. | Up to 5 characters, required. |
| **Position** | Whether the symbol goes before the amount (**Prefix**) or after it (**Suffix**). | Prefix or Suffix. The sample uses Prefix. |
| **Date Format** | How dates are written everywhere in Horilla for the selected company. | Eleven formats, from `30-12-2023` and `12/30/2023` to `Monday, January 1, 2023`. The field shows a row of dashes when nobody has chosen a format yet, which is the case in the sample company. |
| **Time Format** | How times are written. | **12 Hr.** (`06:00 PM`) or **24 Hr.** (`18:00`). Dashes until someone picks one. |

Date Format and Time Format only show to people who may change companies. Both save with their own **Save** button and apply to the selected company; with All Company selected, they are written to every company (read from the product code).

## **Data and Access Controls**

Five switches and drop-downs, all explained in the [Employee chapter](/hr/functional/v2.4/employee): **Restrict Login Account**, **Restrict Profile Edit**, **Work Information Tracking** with its **Tracking Fields** list, and **Default Export Access**. The switches save the moment you flip them (read from the page code; we did not flip them on the shared workspace). Tracking Fields has its own Save button. In the sample company all four switches are on, and ten work-information fields are tracked: Department, Job Position, Job Role, Reporting Manager, Shift, Work Type, Employee Type, Work Location, Company and Basic Salary.

Two things about these switches that the page does not tell you:

- **Restrict Profile Edit adds a rule to Menu Access Restrictions.** When it is on, a **Profile Edit Access** entry appears in [Menu Access Restrictions](/hr/functional/v2.4/settings/menu-access), and the person must be listed there (or hold the matching permission) to edit their own profile. Read from the product code: turning the switch on creates an empty rule, so nobody can edit their own profile until you list people there, unless they hold the matching permission. You decide who is allowed in Menu Access Restrictions.
- **Default Export Access** is kept per company. Superusers can always export, whatever the switch says.

![System Preferences scrolled down to Data and Access Controls, Languages and About](media/settings-system-preferences-more.png)

1. Data & Access Controls
2. Languages
3. About

## **Languages**

**Enabled Languages** decides which languages the language switcher offers to the employees of the selected company. The list has thirteen languages (English (US), Deutsch, Espanol, Francais, Arabic, Portuguese (Brazil), Simplified and Traditional Chinese, Italian, Turkish, Ukrainian, Romanian and Russian). The sample company has only **English (US)** selected, and its top bar has no language icon. **Save Changes** stores the choice.

Read from the product code: the language icon in the top bar appears only when **two or more** languages are selected. The help text says "Leave empty to enable every language", but an empty list actually hides the switcher, so select at least two languages if you want people to be able to change language.

## **About**

A small card with the Horilla version (here **Horilla HR 2.4.0**) and a **Release notes** link to the matching release on GitHub. Quote the version when you report a problem. Everyone who can open Settings sees it.
