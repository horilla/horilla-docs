# **360 Feedback**

**360 Feedback** asks chosen people to give feedback about one employee. Open it from **Performance → 360 Feedback**.

Go to **Performance → 360 Feedback**. A **feedback cycle** asks chosen people to give feedback about one employee.

## **The tabs**

![The Feedbacks to Review tab with status chips and a list of cycles](media/feedback-to-review-tab.png)

1. The four tabs
2. The status chips
3. The table
4. The search, filter, actions and create buttons

- **Self Feedback** lists cycles where you are the person being reviewed.
- **Requested Feedback** lists cycles where you have been asked to give feedback.
- **Feedbacks to Review** lists cycles about the people who report to you. An administrator sees all of them. People who are not managers do not get this tab.
- **Anonymous Feedback** is a separate feature (see below).

The coloured chips filter the list by status: At Risk, Not Started, Behind, Closed and On Track. The filter panel also has quick filters: Overdue, Due Today, Due This Week and Due This Month. A small dot beside the due date turns red when it has passed.

## **Create a feedback cycle**

![The feedback creation form](media/feedback-create.png)

1. Title
2. Employee
3. Manager
4. Subordinates
5. Colleague
6. Period
7. Start and End Date
8. Question Template
9. Key Result
10. Cyclic Feedback
11. Save

Click **Create** and fill in:

- **Employee** is the person being reviewed.
- **Manager**, **Subordinates** and **Colleague** are the people who will give feedback. Colleagues are meant to be people in the same department.
- **Period** is a convenience. Picking one fills in the two dates (read from the product code). Nothing links the cycle to the period afterwards.
- **Question Template** is the set of questions reviewers answer.
- **Key Result** can tie the cycle to the employee's key results.
- **Cyclic Feedback** repeats the cycle. Turn it on and set how often.

Creating a feedback cycle needs the *add feedback* permission, or being someone's reporting manager.

## **Repeating cycles**

When a cycle is **cyclic**, Horilla works out the next start and end dates by adding the repeat period. A job that runs every day at 8 in the morning looks for cycles whose next start date is today. We ran that job by hand on the earlier local test copy (not on the demo workspace). It:

- created a new cycle with the title "(old title) - cyclic (old start date)", the status Not Started, and the new dates,
- copied the manager and the question template,
- **did not copy** the colleagues, subordinates, other reviewers or key results, so the new cycle starts with nobody to answer it,
- switched the repeat setting off on the old cycle and left it on in the new one.

Add the reviewers to each new cycle yourself. The detail page of a repeating cycle shows its **Cyclic feedback period** (for example 3 Months) and **Next feedback on** (the next start and end dates).

## **Answer feedback**

A reviewer opens **Requested Feedback** and clicks the answer icon on the row.

![The requested feedback tab for a reviewer](media/feedback-requested-tab.png)

1. The tabs
2. The table
3. The answer and view icons

![The Feedback Answer page with a text answer, five stars, a yes-or-no question and a Likert scale, filled in but not submitted](media/feedback-answer-form.png)

1. The title and cycle
2. A text answer
3. A star rating
4. A yes-or-no question
5. A Likert scale
6. Submit Feedback

The questions come from the cycle's question template. A question can ask for **text**, a **star rating** from one to five, **yes or no**, a choice from a list, or a **Likert** scale (Strongly Disagree to Strongly Agree). The page above shows four of these; we filled it in for the screenshot and did not send it. The choice-from-a-list type was not on our demo template, so that one is read from the product code. Press **Submit Feedback** to send the answers. The first answer moves a cycle from Not Started to **On Track** (read from the product code).

On the earlier local test copy, in our automated browser, the **Submit Feedback** button did not send the form. We posted the same form data by script instead, and both reviewers' answers saved correctly. We did not find the reason, so we cannot say whether real browsers are affected.

## **The detail page**

![A feedback detail page listing reviewers and whether each has answered](media/feedback-detail.png)

1. The status and actions
2. The owner and dates
3. The answered employees
4. The tabs
5. The reviewers
6. The status column

Click a cycle to open it. Pictures at the top show who has answered and who has not. Reviewers are grouped as Employee, Manager, Subordinates, Colleague and Other Employees (only the groups that have people are shown), each marked **Completed** or **Not-completed**, with an **Answer View** button. A manager can change the cycle's status with the drop-down.

![The Feedback Overview tab with one question opened to show every answer](media/feedback-overview.png)

1. The tabs
2. The opened question
3. The open and close sign

**Feedback Overview** lists every question. Open one to see each reviewer's answer side by side.

## **Anonymous feedback**

![The Anonymous Feedback tab](media/feedback-anonymous-tab.png)

1. The tabs
2. The search and buttons
3. The table
4. The row actions

Anonymous feedback is a separate, lighter feature. Click **Create** to open the form.

![The anonymous feedback form](media/feedback-anonymous-create.png)

1. Feedback Subject
2. Based On
3. Feedback Description
4. Save

**Based On** points the feedback at one target: General (the whole company), an Employee, a Department or a Job Position. The saved entry has no author field, so Horilla does not record who wrote it. An administrator saw all six entries on our workspace. A plain employee saw none.
