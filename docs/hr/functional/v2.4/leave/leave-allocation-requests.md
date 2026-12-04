# **Leave Allocation Request**

Allocation requests add days to a balance. They change how many days a person has, not when they are away.

An allocation request asks for extra days on a balance. For example someone asks for more Casual Leave, or HR tops up Sick Leave after it is used. It changes how many days a person has, not when they are away.

Go to **Leave → Leave Allocation Request**. The first tab, **My Leave Allocation Request**, lists your own requests. The second, **Leave Allocation Requests**, lists everyone's. HR sees all, and managers see their team.

![Leave Allocation Requests tab with search, filter, actions, create, status chips and row actions](media/allocation-list.png)

1. The tabs
2. Search
3. Filter
4. Actions
5. Create
6. Select
7. The status chips
8. The row actions

The columns are Employee, Leave Type, Requested Days, Created By, Status, Description and Comment. The coloured chips filter by **Rejected**, **Requested** and **Approved**. You can filter by leave type, employee, creator, a range of days or status.

**Actions** holds the bulk options. Tick the rows you want (or use **Select** to pick them all), then choose **Bulk Approve**, **Bulk Reject** or **Delete** to apply it to every ticked request at once. HR with the right permission also gets **Bulk Allocate Leave**. It gives the same number of days of one leave type to many employees at once, with a description and an **Approve** switch that approves each request as it is made.

The row icons are **Approve**, **Reject**, **Edit** and **Delete**. Approve works while the request is *Requested*. Reject works while it is *Requested* or *Approved*. Edit and Delete work only while it is *Requested*.

## **Request an allocation**

![Create allocation request form](media/allocation-create-form.png)


*The allocation request form.*

- **Leave Type** — the leave type you want extra days on. It does not offer the compensatory type, because those days are earned through [compensatory requests](/hr/functional/v2.4/leave/compensatory-leave-requests).
- **Employee** — defaults to you. Managers and people with permission can pick someone they manage.
- **Requested Days** — how many extra days you are asking for.
- **Attachment** — an optional supporting file.
- **Description** — why you need the days. It is required.

Every request starts as *Requested* and waits for a manager or HR.

## **Approve or reject**

![Details of a waiting allocation request with Approve, Reject, Edit and Delete buttons](media/allocation-detail.png)

1. The employee
2. The fields
3. The buttons

The details show the days requested, the leave type, the created date, who created it and the description. A **View attachment** button appears when a file was added, and a rejected request also shows its **Reason for Rejection**. For a request that is already decided, the buttons that no longer apply are greyed out.

**Approve** adds the days straight to the employee's available days and tells them. If they have no balance of that type yet, one is created. **Reject** asks for a reason first. Rejecting a request that was already approved takes the days back out, but never below zero. In the ledger the change shows as a **Balance updated** row. The dashboard's **Pending Allocation Requests** card links here, filtered to *Requested*.
