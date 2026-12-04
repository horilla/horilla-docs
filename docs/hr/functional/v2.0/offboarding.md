# **Offboarding**

The Offboarding module handles an employee's exit: the resignation letter, the
notice period, the tasks that must be finished before they go (handover,
interview, final settlement, returning assets), and the final step of
archiving the employee. It's found in the sidebar under **Offboarding**, with
three submenus: **Dashboard**, **Resignation Letters**, and **Exit Process**.
One page, **Offboarding Rules**, lives under **Settings → Offboarding**.

Access is mixed, and the menu appears for more people than you might expect:

- The **Offboarding** menu is shown to anyone with a permission on the module,
  to anyone who manages an offboarding, a stage, or a task, and to an employee
  who is currently being offboarded.
- **Dashboard** needs `offboarding.view_offboarding`.
- **Resignation Letters** needs two things: the **Allow Resignation Request**
  setting switched on, and `offboarding.view_resignationletter`.
- **Exit Process** has no condition of its own, so it shows whenever the
  parent menu does.

::: info About these pages
Written for Horilla 2.4.0. There was no earlier version of this chapter to compare with, so it was written from the 2.4.0 product code. The screenshots come from a demo company, "Lakeside Works Inc.", signed in as an HR administrator. Almost every screen was also checked on screen: the dashboard, the Resignation Letters list, its row icons, the create form, the detail pop-up, the comments panel and the Approve, Reject and Cancel Request dialogs, the employee-profile tab, the Exit Process list and card views, the Create Offboarding wizard, the stage, task and Add Employee forms, the Notes panel and the Offboarding Rules page. What happens after you submit the **Change the Designations** dialog was read from the product code and not run.
:::

## **What is new in 2.4.0**

This chapter was written from scratch for 2.4.0. Compared with the earlier pages for this module, it now covers:

- **Resignation Letters**, a full workflow: create a letter, approve or reject it, cancel it, comments, notifications and the **Resignation** tab on the employee's own profile. It needs the **Allow Resignation Request** setting switched on. See [Resignation Letters](/hr/functional/v2.0/offboarding/resignation-letters).
- **A dashboard** with four cards, the offboarding pipeline, six charts, a notice period tracker and an unreturned assets panel. See [Offboarding Dashboard](/hr/functional/v2.0/offboarding/dashboard).
- **The Exit Process** as a list and as cards, a two-step wizard to create an offboarding, stage types, task columns, notes and a stage-order pop-up. See [Exit Process](/hr/functional/v2.0/offboarding/exit-process).
- **Archiving.** Moving an employee into an **Archived** stage switches off their employee record and login, and **Un Archive** brings them back.
- **Required tasks** that block a move to another stage, and **Show managing records** to hand over a leaver's manager roles.

## **How the module is laid out**

1. A **resignation letter** is requested by an employee and approved or rejected by someone with permission. Approving it puts the employee into an offboarding.
2. An **offboarding** is a named exit programme, such as "Exit 2026". It has managers, a status and a pipeline of **stages**.
3. A **stage** has a type: Notice period, Interview, Work handover, FnF Settlement, Other or Archived. Employees move from stage to stage.
4. **Tasks** belong to a stage (for example "Return laptop") and are assigned to employees. **Notes** record what managers wrote.
5. The [dashboard](/hr/functional/v2.0/offboarding/dashboard) reports on all of this, and [Offboarding Rules](/hr/functional/v2.0/offboarding/rules) sets the resignation switch and the default notice period.

## **Pages in this chapter**

| Page | Where | What it is for |
|---|---|---|
| [Offboarding Dashboard](/hr/functional/v2.0/offboarding/dashboard) | **Offboarding → Dashboard** | Exit figures, pipeline, charts and notice tracker |
| [Resignation Letters](/hr/functional/v2.0/offboarding/resignation-letters) | **Offboarding → Resignation Letters** | Request, approve, reject or cancel a resignation |
| [Exit Process](/hr/functional/v2.0/offboarding/exit-process) | **Offboarding → Exit Process** | Employees moving through exit stages, with tasks and notes |
| [Offboarding Rules](/hr/functional/v2.0/offboarding/rules) | **Settings → Offboarding → Offboarding Rules** | Allow resignation requests and set the default notice period |

## **What happens automatically**

Very little. Adding an employee to an offboarding records the notice period and tracks tasks, and one thing is automatic: **moving an employee into a stage of type Archived with the dropdown archives them**. Their employee record is marked inactive and their login is switched off. See [What the Archived stage does](/hr/functional/v2.0/offboarding/exit-process#what-the-archived-stage-does).

- Approving a resignation letter adds the employee to the chosen offboarding. It does not assign tasks and does not archive anyone.
- The module sends **no automatic emails** and has **no scheduled jobs**. Nothing moves an employee when their notice period ends.
- There is no link to Payroll for the final settlement, and no automatic reminder to return assets. The dashboard's **Unreturned Assets** panel only lists what is still held.

## **Who can do what**

- **The Offboarding menu**: any offboarding permission, managing an offboarding,
  stage, or task, or being currently offboarded.
- **Dashboard**: `offboarding.view_offboarding`.
- **Resignation Letters**: the setting on plus `view_resignationletter` to see
  the list. Anyone can create their own letter while the setting is on.
- **Approve, reject, and decide a cancellation**: `change_resignationletter`.
- **Cancel or request cancellation of a letter**: only its owner.
- **Delete a letter**: `delete_resignationletter` (the interface also blocks
  Approved and Cancellation Requested letters).
- **Comments on a letter**: its owner, the owner's reporting manager, or
  `change_resignationletter`.
- **Create an offboarding**: `add_offboarding`. **Edit it**: `change_offboarding`
  or being its manager. **Delete it**: `delete_offboarding`.
- **Add a stage, reorder stages**: `add_offboardingstage` or being an
  offboarding's manager.
- **Add an employee**: `add_offboardingemployee` or managing an offboarding.
- **Move an employee between stages**: stage managers and users with
  `change_offboarding` or `change_offboardingemployee`.
- **Archive or un-archive an employee**: `employee.delete_employee`.
- **Delete an offboarding employee**: `delete_offboardingemployee`.
- **Tasks**: create with `add_offboardingtask` or being a manager, assign with
  `add_employeetask` or being a manager, delete with `delete_offboardingtask`.
- **Offboarding Rules**: `change_offboardinggeneralsetting` (and
  `payroll.change_payrollgeneralsetting` for the notice period).

Permissions are assigned in the Roles / Permissions settings, where this app is
listed as **Offboarding**.

## **Notes on the screenshots**

- The **Resignation** tab on a profile shows only on the employee's own profile. An employee opens it from the user menu, **My Profile**. That screenshot was taken signed in as the employee.
- A signed-in employee has no Offboarding menu until they are in an offboarding.
- The Exit Process page remembers the last tab and the last view (list or cards), so it can open on a different offboarding or view than you left it.
- The Resignation Letters list sometimes opens with a **Status: Requested** filter chip and sometimes with all letters. The list screenshots were taken with the chip cleared.
- The page is titled **Resignations**, and the breadcrumb shows the raw page names (`offboarding-pipeline`, `resignation-requests-view`, `offboarding-rules-view`).
- Stage names differ in the demo ("Final Paycheck" in place of "FNF"), but the stage types are the same.
- The dashboard was captured with the period set to **This Year** so every chart has data.
