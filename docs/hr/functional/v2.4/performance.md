# **Performance**

The Performance module is where a company sets goals and checks how they are going. It covers four things: **objectives** with measurable **key results** (often called OKRs), **360° feedback** from colleagues, **meetings** with notes, and **bonus points** for good work. A dashboard pulls the numbers together. Open it from **Performance** in the sidebar.

::: info About these pages
Written for Horilla 2.4.0. The screenshots come from a demo company, "Lakeside Works Inc.", with 35 employees. We looked at it as an administrator, as a reporting manager and as a plain employee. Some behaviour, such as the automatic bonus rules, the repeating-feedback job and what the create and add-assignee requests allow, was tested earlier on a test copy of the product and was not tried again in the demo, because it would change shared data. Where something was read from the product code but not run, the text says so.
:::

## **What is new in 2.4.0**

If you used an older version, these are the changes you will notice first.

- **The sidebar item is now "Employee Objectives"**, and its two tabs are **My Objectives** and **All Objectives**.
- **A rebuilt dashboard** with period buttons, four summary tiles, three status donuts, Department Performance, OKR Progress Overview, Top Performers and Upcoming Meetings. The older At Risk list, Progress Trend line and Feedback Completion bars are gone.
- **Objective Templates are no longer a tab in Configuration.** The page still exists, but nothing links to it (see [Employee Objectives](/hr/functional/v2.4/performance/objectives)).
- **The next cycle of a repeating feedback is now created automatically** by a daily job. The older guide said nothing did this. The new cycle does not copy the list of reviewers (see [360 Feedback](/hr/functional/v2.4/performance/feedback)).
- **Configuration has three tabs:** Question Templates, Review Periods and Bonus Point Settings.
- **A Performance tab on the employee profile** with Feedback and Key Results (see [The Performance tab on a profile](/hr/functional/v2.4/performance/profile-tab)).

## **How the module is laid out**

Open **Performance** in the sidebar. The submenus are:

| Submenu | What it is for | Who sees it |
|---|---|---|
| Dashboard | Summary tiles and charts | People with *view employee objective* |
| Employee Objectives | Objectives and who is working on them | Everyone (My Objectives); managers also get All Objectives |
| Key Results | The catalogue of key results | People with *view key result* |
| 360 Feedback | Feedback cycles and anonymous feedback | Everyone |
| Meetings | Meetings and minutes | Everyone |
| Bonus Points | Points given to employees | Everyone can open it |
| Configuration | Question templates, review periods, bonus rules | People with a related permission, or reporting managers |

A few words are used all through the module:

- An **objective** is a goal, such as "Launch the new Customer Portal".
- A **key result** is a measurable part of a goal, such as "Cut p95 page load time to under 2 seconds".
- An **assignee** is an employee working on an objective. Each assignee gets their own copy, with their own progress and status.
- A **feedback cycle** is one round of 360 feedback about one employee.

## **Pages in this chapter**

| Page | Where | What it is for |
|---|---|---|
| [Performance Dashboard](/hr/functional/v2.4/performance/dashboard) | **Performance → Dashboard** | Summary tiles, status charts, top performers and upcoming meetings |
| [Employee Objectives](/hr/functional/v2.4/performance/objectives) | **Performance → Employee Objectives** | Objectives, assignees, progress and status |
| [Key Results](/hr/functional/v2.4/performance/key-results) | **Performance → Key Results** | The catalogue of measurable results |
| [360 Feedback](/hr/functional/v2.4/performance/feedback) | **Performance → 360 Feedback** | Feedback cycles, answering, repeating cycles and anonymous feedback |
| [Meetings](/hr/functional/v2.4/performance/meetings) | **Performance → Meetings** | Meetings and their minutes |
| [Bonus Points](/hr/functional/v2.4/performance/bonus-points) | **Performance → Bonus Points** | Points given to employees, by hand or by rule |
| [Performance Configuration](/hr/functional/v2.4/performance/configuration) | **Performance → Configuration** | Question templates, review periods and bonus point rules |
| [The Performance Tab on a Profile](/hr/functional/v2.4/performance/profile-tab) | **Employee → Employees → a name → Performance** | One employee's feedback and key results |
| [What an Employee Sees](/hr/functional/v2.4/performance/employee-view) | **Performance (as a plain employee)** | The smaller module a plain employee gets |
| [Frequently Asked Questions](/hr/functional/v2.4/performance/faq) | | Short answers to common performance questions |

## **Who can do what**

| Action | Needs |
|---|---|
| Open the Dashboard | *View employee objective* |
| See All Objectives | Reporting manager or permission |
| Create an objective | Any signed-in user (confirmed with a plain employee) |
| Add assignees to an objective | The button shows to people with *add employee objective* and the objective's managers; the request itself has no check |
| Edit or delete an objective | The buttons show to people with *change objective*. The request itself accepts the matching permission or any reporting manager (read from the product code) |
| Change an objective's status | *Change employee objective*, the assignee, or the assignee's reporting manager. Other employees cannot (we tried) |
| Change a key result's current value | *Change employee key result*, the assignee, or their reporting manager |
| Open Key Results | *View key result* |
| Create a feedback cycle | *Add feedback*, or being a reporting manager |
| Delete a feedback cycle | *Delete feedback* |
| Answer a feedback cycle | Being named as a reviewer on it |
| Create anonymous feedback | Any signed-in user |
| Add meeting minutes | *Change meetings*, or being a manager of that meeting |
| Create or delete bonus points | The matching bonus point permission |
| Open Configuration | A related permission, or being a reporting manager |
