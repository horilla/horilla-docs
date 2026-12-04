# **Employee Objectives**

**Employee Objectives** is where goals are created, given to people and tracked. Open it from **Performance → Employee Objectives**.

Go to **Performance → Employee Objectives**.

![All Objectives list with tabs, toolbar, table, assignee avatars and row actions](media/objectives-all.png)

1. The two tabs
2. Search, filter and Create
3. The table
4. The assignees
5. The row actions

- **My Objectives** lists the objectives you are an assignee of.
- **All Objectives** lists every objective, with its managers, key results, assignees, duration and description. A reporting manager and a person with permission see this tab. A plain employee does not.

An **objective** here is the shared goal. The work each person does against it lives in their own copy, described below. The row actions on All Objectives are **+** (add assignees), archive, edit and delete.

## **Create an objective**

Click **Create**. The window is titled "Create Employee Objective", although you are creating the shared objective.

![The create objective form with title, managers, duration, key results, description and three switches](media/objective-create-form.png)

1. Title
2. Managers
3. Duration unit and Duration
4. Key Result
5. Description
6. The switches
7. Save

- **Title**, **Managers**, **Key Result** and **Description** are required. Managers are the people who can follow and update the objective.
- **Duration** is a number plus a unit (Days, Months or Years). It sets how long each assignee has, counted from their start date.
- **Key Result** takes one or more key results from the catalogue. These become the key results every assignee starts with. You can also create a new key result from this field.
- **Add assignees** lets you pick people straight away. **Archive** hides the objective.
- **Self Employee Progress Update** is on by default. It decides whether employees may update their own key results on the page. See the note under [Progress and status](/hr/functional/v2.0/performance/objectives#progress-and-status).

## **Add assignees**

Click the **+** on a row.

![The Add assignees window with a people picker and a start date](media/objective-add-assignees.png)

1. Assignees
2. Start date
3. Save

Pick one or more employees and a start date, then **Save**. For each person Horilla:

1. Adds them to the objective.
2. Creates their own copy of the objective, with its own status and progress. The end date is the start date plus the objective's duration.
3. Copies the objective's key results to them, each with its target and an end date of the start date plus the key result's own duration.
4. Sends them a notification, "You got an OKR!" (read from the product code).

The picker only offers people who are not already assigned. A hand-made request that names someone already assigned ends in a server error (we saw this when we tried it).

## **The objective detail page**

Click an objective's name to open its detail page.

![The detail page for Launch the new Customer Portal with six assignees, each with a progress bar and a status](media/objective-detail.png)

1. The header
2. Edit and Create
3. The duration and managers
4. One assignee's progress bar
5. The status drop-down
6. The row icons

Each assignee has a row with a progress bar, a percentage and a **status** drop-down: Not Started, On Track, Behind, At Risk or Closed. The row icons are:

- the **eye**, which opens a details window,
- the **clock arrow**, which opens the activity drawer,
- the **+**, which adds a key result for that person,
- the **three dots**, which edit, archive or delete their copy,
- the **arrow**, which opens their key results.

The breadcrumb at the top of this page can show the name of a different objective. On the demo workspace the page for "Deliver a record Q4 in sales" showed "Launch the new Customer Portal | Emily Car..." in the breadcrumb, while the page title was right. Ignore the breadcrumb.

![An assignee's row opened to show three key results with current values and statuses](media/objective-detail-expanded.png)

1. The assignee
2. The editable current values
3. Each key result's status
4. Its icons

Opening a row shows each key result with its **Start Value**, **Current Value**, **Target Value**, **Progress Percentage**, dates and **status**. The current value is a box you can change in place.

![The details window for one assignee](media/objective-employee-details.png)

1. The objective details
2. The status
3. Edit, Archive and Delete

The **activity drawer** keeps a history and a comment box.

![The activity drawer with a comment box and a history of status and value changes](media/objective-activity.png)

1. The Activities heading
2. Add Comments
3. The history

Every change to a status, a progress value or a current value is written to the history with the date and time. Comments are scoped to that one assignee's objective.

## **Progress and status**

- A key result's **progress** is its **current value divided by its target**, as a percentage. So 8 out of a target of 12 (the "Close open critical bugs" key result in our data) is 66%. The start value does not count.
- An objective's progress is the **average of its key results' progress**, with each one capped at 100% so one key result cannot lift the rest. You never type an objective's progress; it follows its key results.
- If you set a key result's current value **equal to its target**, its status becomes **Closed** by itself. A value **above** the target is refused with the message "Current value is greater than target value".
- An objective's status is **not** set automatically. Someone changes it with the drop-down.

Who can change a key result's value is: someone with the *change employee key result* permission, the assigned employee, or that employee's reporting manager (read from the product code). The **Self Employee Progress Update** switch only hides the input box on the page. We turned it off and sent the request by hand as the employee, and the value still saved. Do not rely on the switch as a lock.

## **Objective templates**

Older versions had an **Objective Templates** tab in Configuration. In 2.4.0 the page still exists at `/pms/objective-template-list-view/`, but no menu or button links to it.

![The Objective Templates page](media/objective-templates-page.png)

1. The page title
2. Search, filter and Create
3. The table

The page is described as "reusable objective templates", yet it lists every objective (eight on our workspace), not only the ones marked as templates. The one marked as a template, "Quarterly team goal template", has no assignees and does not appear in All Objectives, which lists the other seven. Marking an objective as a template only keeps it out of the My Objectives and All Objectives lists.
