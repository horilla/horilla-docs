# **Departments**

This page belongs to the **Organization** group of Settings, which describes the company: which companies exist, how it is divided into departments, which job positions and roles belong to them, and which days are weekly days off. The pages need the *view* permission for their own item. Ravi, Sofia and Tom could not open any of them.

Most Organization pages share the same layout: the page title, a **Search** box and a **Create** button at the top, then the list with **Edit** and **Delete** icons on each row. Create and Edit open as a window on top of the page. Deleting always opens a confirmation window that lists everything that depends on the record.

::: warning Careful
Departments, job positions, job roles and companies are used by employee records, contracts, leave and payroll. Renaming one changes it everywhere it is used. Deleting one that is in use is blocked unless you tick the confirmation boxes in the delete window; we never pressed Delete.
:::

**Where:** Settings → Organization → Departments (`/settings/department-view/`).

**Who:** People with the *view department* permission. Create, edit and delete need the matching *add*, *change* and *delete* permissions.

![Departments list](media/settings-departments.png)

1. The search box
2. Create
3. The department column
4. The manager column
5. The actions

The table lists **Department**, **Manager** and **Actions**. The sample company has five departments: People, Finance, Sales, Design and Engineering. The **Manager** column comes from the Helpdesk module's department managers, and People shows two names (Daniel Okafor, Maya Chen). A dash means no manager. The small checkboxes and the **Select** button select rows, but no bulk action appears on this page, so you can ignore them.

Click **Create** to add a department.

![Create Department window](media/settings-departments-form.png)

1. The department name
2. The manager
3. The Save buttons

- **Department** is required, up to 50 characters. A department name that already exists in the company is refused with "This department already exists in this company" (read from the product code).
- **Manager** is optional and offers every employee. The small ⓘ says that a manager chosen here also shows in the Helpdesk department managers section.
- **Save And Add Another** saves and clears the form. The edit window shows the same two fields with a single **Save** button.

::: warning Careful
If a department has more than one manager, the edit window shows only one of them. In the sample, People has two managers in the list, but its edit window shows only Daniel Okafor. Read from the product code: saving the window replaces all managers with the one it shows, so Maya Chen would be removed. Change the manager of such a department only when you intend to.
:::

**Delete.** Click the red icon to open the **Delete Confirmation** window. For Engineering it looks like this:

![Delete Confirmation window for the Engineering department](media/settings-departments-delete.png)

1. The message
2. The module tabs
3. Protected Records
4. Other Related Records
5. The three confirmation boxes
6. Delete and Cancel

Engineering is protected by **43 records**: 2 job positions, 14 employee work records and 27 contracts. A further **20 related records** would also be touched (roster entries, approval conditions, announcements, holidays, policies and the department manager). The window says that you must take manual action for the protected records first. The Delete button is greyed out in the window and is meant to switch on only after the three boxes are ticked (we did not tick them). In practice: move people and job positions to another department first, then delete the empty one. We closed the window without deleting.
