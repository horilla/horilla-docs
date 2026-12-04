# **Onboarding Tasks**

**Onboarding Tasks** is the pipeline of stages and tasks each new hire goes through.

## **The onboarding pipeline**

Go to **Onboarding → Onboarding Tasks**. There is one tab per opening, and a count of candidates on each tab. Closed openings are hidden by default.

A new opening starts with one stage called **Initial**. The openings on the demo workspace were set up with four stages: Paperwork, IT Setup, Payroll and Benefits and First Week.

![Pipeline in list view with stages, a candidate row, task columns, status drop-downs and row actions](media/pipeline-list-view.png)

1. The opening tabs
2. The opening's Actions menu
3. The stages
4. The task columns
5. The task status drop-downs
6. The Stage drop-down
7. The row icons

*The table is wider than the screen: it scrolls sideways inside its frame, the Actions column stays in place at the right, and the third task column and the + Task button sit further right, out of view in this picture.*

The **list view** has an accordion for each stage with a table of the candidates in it. Each candidate row shows their email, a **Stage** drop-down and one column for every task in the stage, each with its own status drop-down. The switch at the top right changes between the list and the **card view**, and Horilla remembers your choice.

![Pipeline in card view with one column for each stage](media/pipeline-card-view.png)

1. The opening tabs
2. The opening's Actions
3. The view switch
4. A stage column header
5. A candidate card
6. The stage menu

The card view has one column per stage. Drag a card to another column to move the candidate.

### **Add stages**

Click the opening's **Actions** button.

![Opening Actions menu with Add Stage and Manage Stage Order](media/pipeline-recruitment-actions-menu.png)

1. The Actions button
2. Its menu

*The menu holds Add Stage and Manage Stage Order.*

Choose **Add Stage**.

![Create Stage form with title, stage managers and final stage switch](media/pipeline-add-stage.png)

1. Stage Title
2. Stage Managers
3. Final Stage
4. The Save buttons

Type a title and search for one or more **Stage Managers** by name. They are the people responsible for candidates in this stage. Switch on **Final Stage** for the last one. Moving a candidate into the final stage completes their onboarding. Use **Save And Add Another** to create several in a row.

### **Set the order**

New stages do not have an order yet. In our test they showed "None" in the order list and stayed that way until we saved it. On the demo workspace the four stages already have an order, numbered 0 to 3.

![Update Stage Order window listing the stages with drag handles](media/pipeline-stage-order.png)

1. The list of stages
2. The drag handle
3. Save

Choose **Actions → Manage Stage Order**, drag the stages into the order you want and click **Save**. Do this once after adding stages. The order also decides what "moving forward" means for the required-task check below.

### **The stage menus**

![Stage Actions menu with Edit, Bulk Mail, Send Portal and Delete](media/pipeline-stage-actions-menu.png)

1. The stage's Actions button
2. Its menu

*The menu holds Edit, Bulk Mail, Send Portal and Delete.*

In the list view, each stage has an **Actions** button with **Edit** (rename it, change its managers or the final stage setting), **Bulk Mail**, **Send Portal** and **Delete**. In the card view the same options are on the three-dot menu of the stage column.

![Stage column menu in card view](media/pipeline-stage-menu.png)

1. The menu button
2. Its options

*The options are Edit, Bulk Mail and Delete.*

### **Add tasks**

Tasks belong to a stage. In the list view, click **+ Task** in the stage's table. It sits at the right end of the table header, after the last task column, so you scroll the table sideways to reach it.

![Create Task form with candidates, title, managers and required switch](media/pipeline-add-task.png)

1. Candidates
2. Task Title
3. Task Managers
4. Required
5. The Save buttons

The candidates in the stage are filled in for you. Type the **Task Title**, search for the **Task Managers** (the people who check that it gets done) and switch on **Required** if the task must be finished before the candidate moves on. Each task becomes a column in the table and each candidate gets their own copy of it. The pencil and bin icons next to a task's name edit or delete it.

A candidate's task has one of five statuses: **Todo**, **Scheduled**, **Ongoing**, **Stuck** or **Done**. Change it from the drop-down in the table. The colour of the drop-down follows the status.

### **Required tasks hold a candidate back**

When you drag a card to the next stage in the card view, Horilla checks the candidate's required tasks.

![Cannot Change Stage message naming the outstanding required task](media/pipeline-required-task-block.png)

1. The message
2. Ok

*The message names the outstanding required tasks, here the I-9 and W-4 forms.*

If a required task in the candidate's current stage is not Done, the move is refused and the message names the task or tasks. In the picture we dragged Carlos Mendoza from Paperwork towards IT Setup and the move was refused, so he stayed where he was. (For the picture we also blocked the browser's save request, so even a move that was allowed could not have changed anything on the shared workspace.) Mark the tasks Done and drag again.

Two things to know in 2.4.0:

- The check runs when you **drag a card**. Changing the stage from the **Stage drop-down in the list view** is not blocked.
- The check only works once the stages have an order. In our test a stage that had never been put in order let the candidate through. Save the order first (see above).

### **Notes, mail and allocations**

![Notes panel for a candidate with an existing note and a visible-to-candidate switch](media/pipeline-view-note.png)

1. The note box
2. Add note
3. An existing note
4. The switch that shows it to the candidate

The last three icons on a candidate's row, and the card menu, open:

- **Allocations** opens the allocation window to set up leave policy, assets, allowances and deductions for the candidate before they are an employee. Opening it creates a placeholder employee record for the candidate (see [What happens after the portal](/hr/functional/v2.4/onboarding/candidate-portal)).
- **Send Mail** opens the email window used in Recruitment.
- **View Note** opens the notes panel. A note can be shown to the candidate by turning on its switch.

![Card menu with Allocations, Send Mail, View Note and Document Request](media/pipeline-card-menu.png)

1. The card's three-dot button
2. Its menu

*The menu holds Allocations, Send Mail, View Note and Document Request.*

**Document Request** asks the candidate to upload a file, such as an ID proof. The request shows in the **Documents** tab of their profile.

## **Candidate and employee profiles**

Click a candidate's name to open their profile. The recruitment profile has an **Onboarding** tab.

![Candidate profile Onboarding tab listing tasks with coloured status drop-downs](media/candidate-onboarding-tab.png)

1. The Onboarding tab
2. The task list
3. The status drop-downs

The tab lists the candidate's tasks (nine here) and lets you change each status. The ribbon in the corner of the profile reads **Shortlisted**.

![Employee profile Onboarding tab](media/employee-onboarding-tab.png)

1. The Onboarding tab on the employee profile
2. Its task list

*The profile shown is Priya Nair's.*

After the candidate has become an employee, the same tasks show in the **Onboarding** tab of the employee's profile. An employee who did not come through recruitment sees a note that they were not onboarded through a candidate.
