# **Compensatory Leave Requests**

Compensatory leave is leave earned by working on a day off. The menu item only appears when the feature is switched on.

A compensatory request lets an employee who worked on a day they were not expected to, such as a holiday, a week-off or a day with no shift, claim leave in return. Approval adds days to the **Compensatory Leave Type** balance. The employee then takes them with an ordinary leave request.

The menu item exists only when the Attendance module is installed and compensatory leave is switched on in [Leave Rules](/hr/functional/v2.0/leave/leave-rules). Otherwise it is hidden and the page refuses access.

Go to **Leave → Compensatory Leave Requests**. The first tab is yours. The second shows everyone's, for HR and for managers, who see only their team.

![Compensatory leave requests with tabs, search, filter, create, status chips and row actions](media/compensatory-list.png)

1. The tabs
2. Search
3. Filter
4. Create
5. The status chips
6. Attendance Dates
7. The row actions

The columns are Employee, Leave Type, Attendance Dates, Requested Days and Status. Created By, Description and Comment can be switched on.

## **Create a request**

![Create compensatory leave request with employee, attendance and description](media/compensatory-create-form.png)


*The Create Compensatory Leave Request form.*

- **Employee** — yourself, or, if you are a manager or have the right permission, one of the people you manage. Changing the employee refreshes the attendance list below.
- **Attendance** — the days you worked that qualify. Only a day that is **validated** in attendance and falls on a **non-working day** in the employee's roster is offered. That means a holiday, a week-off or a day with no scheduled shift. A day that is already part of another request (one that has not been rejected) is not offered again. Pick one or more.
- **Description** — why you are claiming the days.

There is no field for the number of days. **Requested Days** is worked out from the days you pick: **1** for a full day present and **0.5** for a half day present. A day can be claimed only once.

## **Approve or reject**

![Details of a compensatory leave request with the attendance date and the Approve and Reject buttons](media/compensatory-detail.png)

1. The employee
2. The fields
3. The buttons

**Approve** adds the days to the balance, creating it if needed, and tells the employee. **Reject** asks for a reason and tells the employee. A request that was approved can still be rejected, and the days are then taken back out. An approved request cannot be edited or deleted. Edit works only while it is *Requested*, and Delete works unless it is *Approved*.

The days sit in the **Compensatory Leave Type** balance, which shows as a card on My Leave Requests while the switch is on. In the ledger the approval shows as a **Balance updated** row. There is only ever one compensatory leave type. It appears in Configuration while the switch is on, with its **Assign** action disabled.

Turning compensatory leave off hides the menu item, the dashboard card and the leave type. Requests already made are kept.
