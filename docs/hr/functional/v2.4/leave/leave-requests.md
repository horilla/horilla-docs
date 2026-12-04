# **Leave Requests**

**Leave Requests** lists the leave requests that HR, managers and approvers decide.

Go to **Leave → Leave Requests**. This is the view for HR and managers. People with the *view leave request* permission see everyone. A plain reporting manager sees only their own team. Approvers named in a [multiple approval rule](/hr/functional/v2.4/leave/configuration#multiple-approval-rules) also see the requests waiting for them.

![Leave Requests list with search, filter, actions, create, select, status chips and row actions](media/requests-list.png)

1. Search
2. Filter
3. Actions
4. Create
5. Select
6. The quick filter and status chips, here with Requested chosen
7. A request waiting on two approvers
8. The row actions

You can filter by employee, leave type, status, department, job position, shift, work type, reporting manager and dates. The coloured chips above the table filter by status in one click. Here **Requested** is chosen, so only waiting requests show and the active filter appears as a chip under the search box. **Select** picks every row that matches the filter, not just the page you see. The table can be sorted and grouped.

Besides the usual columns, the table shows **Available Balance** (the employee's current balance of that leave type) and **Leave Clash** (how many other requests overlap, see [Leave clashes](/hr/functional/v2.4/leave/leave-requests#leave-clashes)). The column button at the end of the header switches **Comment** and **Penalties** on as well. A request that is waiting on an approval chain shows its progress in **Status**, such as *1 / 2 Approved*.

The row icons are, from left to right: **Approve** (green), **Reject** (red), **Penalty**, **Edit** and **Delete**. They work or grey out depending on your permission and the request's status. Edit only works until the leave has ended. Delete only works while the request is *Requested*.

![Actions menu with Import, Bulk Approve, Bulk Reject, Export and Delete](media/requests-actions-menu.png)

1. The Actions button
2. Its menu

- **Bulk Approve** approves every ticked request that is still *Requested*. It does not show the forecast summary first.
- **Bulk Reject** asks for one reason and uses it for every ticked request.
- **Delete** removes ticked requests, but only those still *Requested*.
- **Import** loads requests from a spreadsheet. It needs the *add leave request* permission.
- **Export** sends the filtered list or your selection to Excel.

After a bulk action a window says how many requests were done and how many were not.

## **Approve a request**

You cannot approve, reject or bulk-approve your own request unless you are a superuser.

Approving checks the balance on the day the leave **ends**. Three things can happen.

**It fits the balance now.** The request is approved and the days come off. When a manager approves, the employee's carried-forward days are used first, then the available days. The employee is told by notification and email.

**It only fits after a reset.** This is a [forecasted leave](/hr/functional/v2.4/leave/forecasted-leave). A summary opens first.

![Approve Forecasted Leave dialog with the leave details, forecast timeline and the Approve button](media/requests-approve-forecast.png)

1. The leave details
2. The leave type's policy
3. The timeline
4. Already Booked
5. This Request and Left After This Leave
6. Cancel and Approve

The timeline reads from the balance now, through each reset and expiry, to the cycle the leave is charged to. **Already Booked** lists the employee's other waiting requests that count against the same cycle. Press **Approve** to bring the balance forward to that cycle.

**It does not fit.** A **No Available Leave** window appears.

![No Available Leave dialog with the employee, balance and shortfall, and a Reset Now and Approve button](media/requests-no-balance.png)


*The No Available Leave window, with the employee, the figures and the **Reset Now & Approve** button.*

It shows **Balance Now**, **Short By** and, when a reset comes before the end date, **Balance On End Date**. If resetting the balance today would cover the leave, you have permission to change leave balances and it is not your own request, the window offers **Reset Now & Approve**. That resets the balance early, approves the leave and adds the comment *Balance reset early to approve this request*. If the reset would still not cover it, nothing changes. In every other case the window says *The Balance Does Not Cover This Leave* and the request stays as it was.

If the leave type has a [multiple approval rule](/hr/functional/v2.4/leave/configuration#multiple-approval-rules), each approver signs off in turn. The leave becomes *Approved* and the days come off only when the last one signs. A superuser can approve at any step. If any approver rejects, the request is rejected at once.

## **Reject a request**

Click the red icon, or **Reject** in the details view. Reject works while the request is *Requested*, or *Approved* with an end date that has not passed. Rejecting an approved leave gives its days back.

![Rejection Reason window with a text box and a Save button](media/requests-reject-form.png)


*The Rejection Reason window. Type the reason in the box and press **Save**. The employee sees it in the request's comments and in the details view.*

## **Cancellation requests**

When an employee asks to cancel an approved leave, the row's tick and cross change into **Approve Cancellation** and **Reject Cancellation**. They appear for people who can approve that leave.

- **Approve Cancellation** (after you confirm) sets the leave to **Cancelled** and gives the days back.
- **Reject Cancellation** asks for a reason and sets the leave back to **Approved**, with its dates and days unchanged.

Either way the employee is told by notification and email, and your decision is added as a comment. While a cancellation is pending, the ordinary Approve and Reject do not apply. A cancellation does not go through the approval chain. Anyone who can approve the leave can decide it.

## **Add a request for someone else**

Click **Create**. The **Create Leave Request** button in [Quick Actions](/hr/functional/v2.4/leave/my-leave-requests#apply-for-leave) opens this same form for anyone who has permission to add leave requests. Everyone else gets their own Apply form from it.

![Create leave request form for another employee with an available leaves badge and a pending badge](media/requests-create-form.png)

1. The Available Leaves badge with its info icon
2. Pending Leaves Requests

The form is the Apply form with one extra field. The fields are:

- **Employee** — the person the leave is for. It offers the people you may submit for, which are your team and yourself. Changing it refreshes the leave types.
- **Leave Type** — only types that employee has a balance for.
- **Start date** and **Start Date Breakdown**, **End date** and **End Date Breakdown** — the dates, each with a **Full Day** or half day choice.
- **Attachment** — an optional JPG, PNG or PDF. It is required when the leave type says so.
- **Description** — the reason. It is required.

The items on top work like this:

- **The Available Leaves badge (1)** shows the employee's balance for the chosen type. Click its **info icon** to open the forecast window below.
- **Pending Leaves Requests : (2)** says the employee already has one request waiting for this leave type. Here Emily Carter has one for 14 to 16 December.
- A **yellow bar** warns when the dates include a company holiday, exactly as on the Apply form.

A leave type that needs no approval is approved the moment you press **Save**. Otherwise the request is created as *Requested* and the reporting manager is told.

![Leave Forecast window with the policy line, the timeline, already booked leave and the verdict](media/requests-forecast-table.png)

1. The policy line
2. The timeline
3. Already Booked
4. The totals
5. The verdict

Click the info icon on the badge to open the forecast. [Forecasted leave](/hr/functional/v2.4/leave/forecasted-leave) explains each part.

## **Request details**

Click a row to open its details.

![Leave request details with the employee, dates, a two-step approval chain and action buttons](media/requests-detail.png)

1. The employee
2. The fields
3. Multiple Approvals
4. The action buttons
5. The previous and next arrows

The view shows the employee with department and job position, the leave type, days, dates, who created it and when, and the description. A **View attachment** button appears when a file was added. The view adds **Penalties** when any exist, and **Multiple Approvals** when the leave type has an approval chain. Here the chain has two steps: the first approver has not marked yet, and the second has approved. The chain lists each approver and whether they have approved, rejected or not responded. A rejected request also shows **Reason for Rejection**. Comments are kept in a side thread.

The buttons at the bottom follow the same rules as the row icons.

## **Penalties**

Click **Penalty** on a row to record a penalty for a leave, such as leave taken without notice.

![Penalty window with leave type, days to deduct, deduct from carryforward and amount, and the employee's balances](media/requests-penalty-form.png)

1. The employee's balances
2. The rules the window lists at the bottom

- **Leave Type** — the leave type the days come off. It is optional when **Deduct Leave** is 0.
- **Deduct Leave** — how many days to take off the balance. You cannot deduct more than the balance holds.
- **Deduct From Carryforward** — tick it to take the days from carried-forward days instead of available days.
- **Penalty Amount** — an optional money amount. It is taken from the payslip for that date.

The table **(1)** shows the employee's balance for every leave type, so you can see what a deduction would leave. The notes **(2)** repeat the rules above. Penalties appear in the **Penalties** column and in the request's details.

## **Leave clashes**

The **Leave Clash** column counts other active requests that overlap this one. Only people in the same company who share the employee's **department or job position** are counted. Cancelled and rejected requests are not. Click the icon for the list, with a **Clashed Due To** column saying department, job position or both. Use it to judge whether approving would leave a team short.

## **See also**

- [Approve a leave request](/hr/functional/v2.4/leave/guides/approve-a-leave-request)
- [Create a leave request for an employee](/hr/functional/v2.4/leave/guides/create-a-leave-request-for-an-employee)
- [Why can an employee request more leave days than the balance?](/hr/functional/v2.4/leave/help/why-can-an-employee-request-more-leave-days-than-the-balance)
- [Forecasted Leave](/hr/functional/v2.4/leave/forecasted-leave)
