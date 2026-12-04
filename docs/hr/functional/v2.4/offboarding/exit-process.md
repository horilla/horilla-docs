# **Exit Process**

The **Exit Process** is the working board: offboardings, their stages and tasks, and the employees moving through them.

![Exit Process in list view, one section per stage](media/exit-process-list.png)

*The Exit Process in list view.*

**Offboarding → Exit Process** is the working board. It has one **tab per
offboarding** (an offboarding is a named exit programme, for example "Exit
2026"), each with a badge counting its employees. The toolbar has a search box,
**Filter**, a **list / card** switch (your choice is remembered), and **Create**
for users with `add_offboarding`.

Who gets in: users with `offboarding.view_offboarding`, managers of any
offboarding, stage, or task, and an employee who is currently being offboarded.
An employee in offboarding sees the tabs but, in the list, only **their own
row**, and can only open **Notes** and change **their own task statuses**.

## **Creating an offboarding**

![Create Offboarding wizard, Basic Information step](media/offboarding-create-basics.png)

*Step 1 of the wizard: the basics.*

**Create** opens a two-step wizard.

1. **Basic Information** ("Title, description, managers and status"): an
   **Offboarding Title** (up to 20 characters), a **Description**, the
   **Managers** (searched from a list of employees), and the **Status**
   (Ongoing by default). All are required. **Next** goes to step 2.
2. **Pipeline** ("Default or custom stages"): choose the **default** pipeline
   or build a **custom** one, then **Save**. **Back** returns to step 1.

![Create Offboarding wizard, Pipeline step with the default stages](media/offboarding-create-pipeline.png)

*Step 2: the pipeline of stages.*

Step 2 explains: "Choose the stages employees move through for this
offboarding. You can always add, rename or reorder stages later from the
pipeline." It offers two cards, **Default pipeline** ("One stage for every
stage type") and **Custom pipeline** ("Build the stages you need"), lists the
stages with a coloured type tag on each, and has a **Create a custom
pipeline** button.

The default pipeline has six stages, in this order: **Notice Period**,
**Exit interview**, **Work Handover**, **FNF**, **Farewell**, and **Archived**.
In a custom pipeline each stage can be renamed, given a type, dragged into
order, or removed. The rules: a stage needs a name of at most 20 characters,
names must be unique (ignoring capitals), every stage needs a valid type, and
a pipeline holds between 1 and 30 stages. A stage that still has employees or
tasks cannot be removed ("This stage has employees or tasks. Move or remove
them before deleting it.").

An offboarding also has a **Status** of **Ongoing** (the default) or
**Completed**. It is only a label you set by hand, and nothing changes it
automatically.

## **Stages and their types**

Each stage has a **Stage Title**, a **type**, and **Stage Managers**, all
required. The **Create Offboarding Stage** form has these three fields and
**Save** and **Save And Add Another** buttons.
The types are **Notice period**, **Interview**, **Work handover**, **FnF
Settlement**, **Other**, and **Archived**. **Only Archived does anything.** The
other types are labels used to group stages on the dashboard and in filters.
There is no link to Payroll for the final settlement, and no automatic
reminder to return assets.

The **Actions** button in an offboarding's header (next to **Add**) holds **Add
Stage** and **Manage Stage Order** (for `add_offboardingstage` or the
offboarding's managers), **Edit** (for `change_offboarding` or its managers),
and **Delete** (for `delete_offboarding`). Each stage section also has its own
**Actions** button with **Edit** and **Delete** for that stage.

![Update Stage Order pop-up](media/exit-process-stage-order.png)

*Manage Stage Order: drag the stages into order and save.*

- **Manage Stage Order** opens an **Update Stage Order** pop-up: a drag list of
  the stages, each with a handle and a number, and a **Save** button. Stages that
  have never been ordered all show "0."; saving numbers them from 1.
- **A stage added with Add Stage is listed first** until you save a new order
  with Manage Stage Order, because it starts unnumbered.
- **Deleting a stage that holds employees deletes those employees' offboarding
  records** (and their tasks and notes), while a stage that holds **tasks**
  cannot be deleted at all. The delete confirmation lists what will go.
- Deleting a stage needs `delete_offboardingstage`, even though the **Delete**
  button shows for `delete_offboarding`.

## **Adding an employee**

![Add Employee form](media/exit-process-add-employee.png)

*Adding an employee to an offboarding.*

The **Add** button at the top of an offboarding tab (for
`add_offboardingemployee` or the offboarding's managers) opens a form with
**Employee**, **Stage**, **Notice Period Starts** (required), and **Notice
Period Ends** (optional), with **Save** and **Save And Add Another** buttons. The
end date starts as the start date plus the default notice period (for example
1 March 2027 for a 1 December start with a 90-day default).

- An employee can be in **only one** offboarding at a time ("Offboarding
  employee with this Employee already exists.").
- Nothing checks that the end is after the start.
- **The end date does not recalculate when you change the start date.** It is
  filled in once.
- The employee is notified: "You have been added to the &lt;stage> of &lt;offboarding>".
- **Edit** (the pencil) reopens the same form and is not available once the
  employee is in the Archived stage.

An employee also arrives here when a resignation letter is approved (see
[Resignation Letters](/hr/functional/v2.4/offboarding/resignation-letters#approving-a-letter)).

## **The list**

Under the tab, a header shows the offboarding's name with its **Actions** button
and an **Add** button. Then the list has one collapsible section per stage, in
order, with the employee count in the header, and 10 rows per stage. Each
section has its own bar with **Select**, an **Actions** button for that stage,
and, once rows are selected, **Update**. An empty stage says "No records
found." Stage titles are only checked for uniqueness in the wizard, so an
offboarding can end up with two stages of the same name, such as two "Notice
Period" stages.

- **Columns**: Employee, **Notice Period** ("In 12 days", "today", or "Notice
  period ended"), Start Date, End Date, **Stage**, Created At, and **Task
  Status** (a `completed / total` badge across **all** the employee's assigned
  tasks, in every stage).
- After those, the stage shows **one column per task** that belongs to it (see
  [Tasks](/hr/functional/v2.4/offboarding/exit-process#tasks)). Each task column header carries a pencil and a bin, and a
  **+ Task** button follows the last task column. A cell shows the task's status
  dropdown (for example **Todo**), or an **Assign** button when the task is not
  yet given to that employee.
- The **Stage** cell is a dropdown for stage managers and for users with
  `change_offboarding` or `change_offboardingemployee`, and plain text for
  everyone else.
- **Search** matches the employee's first name, the stage title, and the
  offboarding title. **Filter** offers Department, Job Position, Job Role,
  Employee Type, Shift, and Work Type for employees, Managers and Status for
  offboardings, Offboarding and Stage Type for stages, and date ranges for the
  notice start, notice end, created date, and the date an exit reason was
  logged. There is no Group by here.
- A **Select** button picks rows for a bulk **Update**, which can set a stage
  (only for users who may change stages) and a status for each task of the
  stage.

### **Moving an employee between stages**

Pick a new stage in the **Stage** dropdown.

- **Required tasks block the move.** If the employee has an assigned task
  marked **Required** that is not Completed in their **current** stage, the move
  is refused with a pop-up "Cannot Change Stage: Complete the following
  required task(s) before moving to the next stage". It applies to any target
  stage, backward as well as forward. Tasks that are not assigned to the
  employee do not block.
- On success the employee is notified: "Offboarding stage has been changed".

![Archived stage with Un Archive in the row actions](media/exit-process-archived-stage.png)

*The Archived stage: the employee is no longer active.*

### **What the Archived stage does**

**Moving an employee into a stage of type Archived, with the dropdown,
archives them**: their employee record is marked inactive and their login (and
API access) is switched off. This is the one automatic effect in the module.

- **It can be undone.** On the Archived stage the row action **Un Archive**
  restores the employee and their login, and leaves them in the Archived stage.
  Both archive and un-archive need `employee.delete_employee`.
- **Moving them out of Archived with the dropdown does not restore access.**
  Use **Un Archive**.
- **Archiving can be quietly reversed.** If the employee is still a reporting
  manager, or a recruitment or onboarding manager, the system keeps them
  active even though the stage says Archived, with no warning when you pick the
  stage. Deal with their roles first using **Show managing records** (below).
  The last superuser can never be archived.
- **Dragging a card and the bulk Update do not archive anyone.** They change
  only the stage, and they skip the required-task check and the notification.

### **Row actions and the detail pop-up**

![Employee detail pop-up with task statuses](media/exit-process-employee-detail.png)

*An employee's details, with their tasks and stage.*

For stage managers and users with `change_offboarding` or
`change_offboardingemployee`, each row has a set of icons for **Send Mail**, **Notes**, **Archive /
Un Archive** (on the Archived stage only), **Show managing records**, **Edit**
(not on the Archived stage), and **Delete** (also needs
`delete_offboardingemployee`). Anyone else, including the employee themselves,
gets **Notes** only. Clicking a row opens a pop-up with the employee's email,
job position, contact, notice period dates, stage, and a status dropdown for
every task assigned to them.

**Show managing records** (the people icon) is enabled only for an employee who
manages something, and greyed out otherwise. It opens a **Change the
Designations** pop-up that says "&lt;name> assigned as." and lists each role they
hold, such as **Reporting manager**, **Recruitment manager**, **Recruitment
stage manager**, and **Onboarding stage manager**, each with a **Replace
Employee** dropdown. Choose who takes over each role and click **Submit** (or
**Cancel**). Do this before archiving a leaver who manages people.

On the **Archived** stage the row shows **Un Archive** (an archive-box icon,
with the tooltip "Un Archive") in place of **Edit**.

**Delete** removes the offboarding record and its tasks, notes, and exit
reasons, and does not change whether the employee is active.

## **The card view**

![Exit Process in card view, one column per stage](media/exit-process-cards.png)

*The card view: one column per stage, 10 cards each.*

The card view shows one column per stage. Each column header has a collapse
arrow, the employee count, the stage title, and a **⋮** menu, and each card
holds the avatar, the name, a **⋮** menu, and the notice period start and end. Drag a card to another column to move the
employee. A move across columns asks the server first and is blocked by
required tasks, as above. **The card view is not narrowed to your own record:**
anyone who can open the page can see every card, including an employee being
offboarded.

## **Tasks**

![Offboarding task form](media/exit-process-task-form.png)

*Creating an offboarding task.*

A **task** is a to-do that belongs to a stage, such as "Return laptop" or
"Hand over documents". Each stage's tasks appear as columns in the list.

- The **+ Task** button (for any manager) opens a form with a **Task Title**
  (up to 30 characters), **Task Managers** (required), the **Stage**, a
  **Required** switch (off by default), and **Task To**, the employees to assign it
to, shown as removable chips. The form has **Save** and **Save And Add Another**
buttons. On
  create, **Task To** is filled with everyone currently in that stage.
- Task titles must be unique within a stage. A task with **no stage** ("All
  Stages in Offboarding") never appears as a column and never blocks a move.
- Each task has a pencil to edit it and a bin to delete it, shown to everyone
  who sees the list. The server decides: deleting needs
  `delete_offboardingtask`, and it removes the task from every employee.
- In an empty task cell, **Assign** gives the task to that one employee.
  Assigning notifies the employee: `Offboarding task "<title>" has been assigned`.
- A task's status is **Todo**, **In progress**, **Stuck**, or **Completed**. The
  cell becomes a dropdown for the task's managers, the stage's managers, users
  with `change_employeetask` or `change_offboardingtask`, and the employee
  themselves. Changing it notifies the task's managers ("Offboarding Task status
  has been updated").
- A standalone **Offboarding Tasks** page exists at
  `/offboarding/employee-tasks-view/`, but it has **no sidebar entry**. The
  only link to it is a slice of the dashboard's **Task Completion** chart, which
  opens it filtered by that status. It is a read-only list of every assigned
  task, newest first, with a search box, **Filter**, and a column toggle. The
  columns are **Employee**, **Task**, **Stage**, **Offboarding**, and **Status**.
  There is no Create button, no row action, and no bulk selection. The
  breadcrumb shows the raw page name "employee-tasks-view".

## **Notes and mail**

![Notes side panel for an offboarding employee](media/exit-process-notes.png)

*Notes on an offboarding employee.*

The **Notes** button opens a side panel titled "&lt;name>'s Note", with an **Add
Comments** box at the top (where you type a note). With no notes it says "No
notes have been added for this employee". Each note shows who
wrote it and the stage the employee was in. Add a note by typing, add files
with the **+** on a note, and remove a note or a file with the bin or minus
icon (shown to stage managers and users with `change_offboarding` or
`change_offboardingemployee`).

**Send Mail** opens the general employee composer. It needs
`employee.change_employee` or being the employee's reporting manager.

## **Exit reasons**

The dashboard has an **Exit Reasons** chart and the list can be filtered by
exit reason, but **the Exit Process has no form to record one.** Exit reasons
are only ever created outside this screen (data import or the API), so the chart
is empty until then.

## **Notifications and automation**

| Event | Who is notified |
|---|---|
| Employee added to a stage | The employee |
| Stage changed with the dropdown | The employees moved |
| Task assigned | The employee |
| Task status changed | The task's managers |

All of these are in-app. **The module sends no automatic emails, and it has no
scheduled jobs.** Nothing moves an employee when their notice period ends, and
nothing links the final settlement to Payroll.
