# **Job Roles**

This page belongs to the **Organization** group of Settings, which describes the company: which companies exist, how it is divided into departments, which job positions and roles belong to them, and which days are weekly days off. The pages need the *view* permission for their own item. Ravi, Sofia and Tom could not open any of them.

Most Organization pages share the same layout: the page title, a **Search** box and a **Create** button at the top, then the list with **Edit** and **Delete** icons on each row. Create and Edit open as a window on top of the page. Deleting always opens a confirmation window that lists everything that depends on the record.

::: warning Careful
Departments, job positions, job roles and companies are used by employee records, contracts, leave and payroll. Renaming one changes it everywhere it is used. Deleting one that is in use is blocked unless you tick the confirmation boxes in the delete window; we never pressed Delete.
:::

**Where:** Settings → Organization → Job Roles (`/settings/job-role-view/`).

**Who:** People with the *view job role* permission.

A **job role** is a more specific title under a job position. For example, the position *People Coordinator* has the roles *Recruiting Coordinator* and *Onboarding Coordinator*.

![Job Roles grouped by job position](media/settings-job-roles.png)

1. The search box
2. Create
3. The column heading
4. A job position group
5. Its roles
6. Their Edit and Remove icons

The list is grouped by job position, written as "Position - (Department)". The sample has ten groups and 20 roles, for example Developer (5 roles) under Engineering and Sales Executive (3) under Sales. Open a group to see its roles.

Click **Create** to add a role.

![Create Job Role window](media/settings-job-roles-form.png)

1. Job Role
2. Job Position
3. The Save buttons

**Job Role** is required, up to 50 characters. **Job Position** is required and accepts several positions. Read from the product code: one role is created for **each** position you pick. The same role name cannot be used twice under one position. The edit window has a single Job Position box.
