# **Employee**

The Employee module is the master record of everyone in the company. It holds each person's details, their work and bank information, who they report to, which shift and work type they follow, and the policies and disciplinary records that apply to them. Almost every other module (Leave, Attendance, Payroll, Recruitment and more) reads from it. Open it from **Employee** in the sidebar.

::: info About these pages
Written for Horilla 2.4.0. The screenshots come from a demo company, "Lakeside Works Inc.", with 35 employees, so the names, numbers and dates you see belong to that sample company. The behaviour statements were first tested on an earlier local copy, and every screen was then retaken on the demo workspace on 2 December 2026. One exception, the Can't Archive window, is explained where it appears. Parts marked "After 2.4.0" were read from the product source of 2 December 2026 and have not been run in the demo. Where something was read from the product code but not run, the text says so.
:::

## **What is new in 2.4.0**

If you used an older version, these are the changes you will notice first.

- **A new Employee Dashboard** shows pending requests, distribution charts, hires versus exits and documents about to expire.
- **Passwords are random.** A new employee gets a random password, not their phone number. Admins can send an invitation email so the person sets their own password, or reset a password and copy the new one once.
- **Import has its own wizard.** Employees are imported through **Settings → Master Data → Import Data**, with *Create New*, *Update Existing* and *Create or Update* modes.
- **Work information changes ask "Why this change?"** and are recorded in the profile's **History** tab. Which fields are tracked is a setting.
- **Salary on the work information form is read-only.** It comes from the employee's contract.
- **The History tab covers every model**, with filters for model and date.
- **Penalty tab** lists penalties for late arrivals, early departures and leave (added in 2.3.0).
- **FAQ tab** sits beside Policies in Policies and Discipline.
- **Disciplinary Action Types moved to Configuration.**
- **Archived employees show a corner ribbon** on their profile.
- **Records are checked per employee.** Managers can only act on people they manage unless they hold the matching permission (2.3.0 security changes).

## **How the module is laid out**

Open **Employee** in the sidebar. The submenus are:

| Submenu | What it is for | Who sees it |
|---|---|---|
| Dashboard | Headcount charts and pending requests | People with *view employee* permission, and reporting managers |
| Employees | The employee list | Reporting managers, *view employee* permission, or accessible-employee rules |
| Organization Chart | The reporting tree | Everyone |
| Requests | Shift, work type and document requests | Everyone |
| Work Schedules | Rotating shifts, rotating work types and the roster | *View* permission for those items, or reporting managers |
| Policies & Discipline | Policies, FAQ, disciplinary actions and penalties | Everyone (the content is filtered) |
| Configuration | Shifts, work types, employee types, tags, action types | Anyone who may view at least one of these |

A few words are used all through the module:

- **Badge ID** is the employee's unique code, for example LW-0007.
- **Work information** is the job side of a record: department, job position, shift, reporting manager and so on.
- **Reporting manager** is the person an employee reports to. The organization chart is drawn from this one field.

## **Pages in this chapter**

| Page | Where | What it is for |
|---|---|---|
| [Employee Dashboard](/hr/functional/v2.4/employee/dashboard) | **Employee → Dashboard** | Request counters, distribution charts, new employees and expiring documents |
| [Employees](/hr/functional/v2.4/employee/employees) | **Employee → Employees** | The employee list, creating, importing, exporting and archiving |
| [Employee Profile](/hr/functional/v2.4/employee/employee-profile) | **Employee → Employees → a name** | One person's record, its Actions menu and its tabs |
| [Organization Chart](/hr/functional/v2.4/employee/organization-chart) | **Employee → Organization Chart** | The reporting tree |
| [Requests](/hr/functional/v2.4/employee/requests) | **Employee → Requests** | Shift, work type and document requests |
| [Work Schedules](/hr/functional/v2.4/employee/work-schedules) | **Employee → Work Schedules** | Rotating shifts, rotating work types and the Shift Roster |
| [Policies and Discipline](/hr/functional/v2.4/employee/policies-discipline) | **Employee → Policies & Discipline** | Policies, FAQ, disciplinary actions and penalties |
| [Employee Configuration](/hr/functional/v2.4/employee/configuration) | **Employee → Configuration** | Shifts, work types, employee types, tags, extra fields and action types |
| [My Dashboard](/hr/functional/v2.4/employee/my-dashboard) | **Dashboard → My Dashboard** | Moved: the personal page is now part of the Dashboard chapter |
| [Frequently Asked Questions](/hr/functional/v2.4/employee/faq) | | Short answers to common employee questions |

## **Things that happen automatically**

- **Login and invitation:** creating an employee creates their login and sends an invitation email.
- **Experience:** a scheduled job recalculates each active employee's work experience.
- **Disciplinary blocks:** a scheduled job blocks and restores logins for suspensions and dismissals.
- **Rotating work types:** a scheduled job switches people when their next switch date arrives.
- **Rotating shifts and the roster (after 2.4.0):** a job that runs every night at 00:10 extends every rotation 60 days ahead, starts permanent shift requests that are due, and tells each employee whose shift changes today. The older jobs that switched shifts every four hours are switched off in the latest source.
- **Notifications:** employees are told when a disciplinary action is taken against them, and managers when a request needs approval.

These jobs need Horilla's scheduler process to be running.

## **Who can do what**

Most actions are allowed either by a permission or by being the right manager.

| Action | Needs |
|---|---|
| See the employee list | *View employee*, or being a reporting manager |
| Create an employee | *Add employee* |
| Edit an employee, send mail, reset password, import | *Change employee*, or being their reporting manager (work information needs the permission even for your own record) |
| Archive or un-archive, delete | *Delete employee* |
| View Groups & Permissions | The employee, their reporting manager, or a superuser |
| Change Groups & Permissions | Superuser only |
| View the Note tab | Not the employee themself (except a superuser) |
| Block or un-block an account | *Change employee*, and *Restrict Login Account* switched on |
| View policies | *View policy* sees all. Others see policies marked *Publish to all*. |
| Open the roster planner for everyone | *View roster* (after 2.4.0; without it you see your own reports) |
| Plan the roster for others, and publish it | *Change roster* |
| Import a roster file | *Add roster* (after 2.4.0) |
| Approve shift and work type requests | The reporting manager, or the *approve* permission |
| See Configuration | *View* permission for at least one of its items |
