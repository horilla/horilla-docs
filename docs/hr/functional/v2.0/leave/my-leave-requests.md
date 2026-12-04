# **My Leave Requests**

**My Leave Requests** is where you see your own leave balances, apply for leave and ask to cancel approved leave.

Go to **Leave → My Leave Requests**. Every employee has this page. It shows your balances, your requests and the button to apply.

![My Leave Requests with balance cards, one card expanded, search, filter, create and the status chips](media/my-requests.png)

1. The balance cards
2. The expanded forecast boxes
3. Search
4. Filter and Actions
5. Create
6. The status chips
7. The row actions

*The row marked here is a leave whose cancellation has been requested, so its icons are greyed out.*

Each card is one leave type you have a balance for. It shows **Available Leave Days** and **Total Leave Taken**. A leave type without a day limit shows **No Limit**. Click **More details** to see your **Carryforward Leave Days** and **Total Leave Days**, and two boxes that look ahead:

- **Carry Forward Expiry** gives the date carried-forward days lapse and how many will be lost, or *Nothing to expire*.
- **Next Leave Reset** gives the date the balance resets and what you will have right after.

Click a card to open the Apply form with that leave type already chosen. You only see leave types HR has assigned to you. The compensatory leave type shows only when compensatory leave is switched on.

The table lists your requests. Click a coloured chip to show one status. The columns are Leave Type, Start Date, End Date, Requested Days and Status. A request waiting on several approvers shows its progress, for example *1 / 2 Approved*. **Actions** on the navbar holds the bulk options. Tick the rows you want (or use **Select** to pick them all), then choose an action to apply it to every ticked row at once. Here the only bulk action is **Delete**, which removes the ticked requests that are still *Requested*.

The statuses are:

| Status | Meaning |
|---|---|
| **Requested** | Waiting for a decision. |
| **Approved** | Accepted. The days are taken off the balance. |
| **Cancel Requested** | The employee asked to cancel an approved leave. It stays in force until a manager decides. |
| **Cancelled** | The cancellation was approved. The days went back. |
| **Rejected** | Declined. Any days that had been taken went back. |

The three icons at the end of a row are **Cancel**, **Edit** and **Delete**. Edit and Delete only work while the request is *Requested*. Cancel works for an approved leave that has not ended and that you have not already asked to cancel.

## **Apply for leave**

Click **Create**. Click a balance card instead to start with its leave type chosen.

You can also apply from any page, without opening the Leave module. The red arrow at the bottom left of the screen is **Quick Actions**. Click it and a row of round buttons slides out.

![Quick Actions row opened at the bottom left, with the Create Leave Request button](media/quick-action-leave.png)

1. The Quick Actions arrow
2. The Create Leave Request button

The calendar button with a plus (2) is **Create Leave Request**. Hover over a button to see its name. It opens the same form as **Create**, in a window over the page you are on. The other buttons start a ticket, an asset request, a reimbursement, a work type request, a shift request or an attendance request, and people who can add announcements also get an announcement button. Which ones you see depends on the modules installed.

![Apply leave form with the available leaves badge, leave type, dates, attachment and description](media/apply-leave-form.png)

1. The Available Leaves badge
2. Pending Leaves Requests
3. The holiday warning

*They appear once you pick a leave type and dates.*

- **Leave Type** — the kind of leave you want. It lists only the types you have a balance for.
- **Start date** and **Start Date Breakdown** — the first day of the leave, and whether you take a **Full Day** or a half day on it.
- **End date** and **End Date Breakdown** — the last day of the leave, with the same full or half day choice. For one day, use the same date in both places.
- **Attachment** — an optional JPG, PNG or PDF, such as a medical certificate. It becomes required when the leave type says so.
- **Description** — why you need the leave. It is required.

Once you pick a type and dates, extra items appear above the form:

- **Available Leaves (1)** is the balance this request will be judged against. It turns red when the balance is zero or too small. Managers and HR also see a small **info icon** on it, explained below.
- **Pending Leaves Requests (2)** counts your other waiting requests of this type. They are held against your balance for the same period.
- **The yellow bar (3)** warns that the dates include a company holiday. Here it is Founders Day.
- *The selected dates result in 0 leave days for this leave type. This request cannot be submitted.* appears when every day is a holiday or week-off that this leave type does not charge.

The days charged are worked out for you from your dates and half-day choices. Holidays and week-offs are left out only when the leave type is set to exclude them.

Reporting managers and HR also get an **info icon** on the badge. It opens the forecast table, described in [Forecasted leave](/hr/functional/v2.0/leave/forecasted-leave). An employee who is not a manager sees only the balance figure.

When you press **Save**, a leave type that needs no approval is approved at once and the days are taken off. Otherwise the request goes to your reporting manager, who is told by notification and email. If an [approval rule](/hr/functional/v2.0/leave/configuration#multiple-approval-rules) matches your request, it goes to the approvers named in that rule instead, and only they can approve it.

A request cannot be saved when:

- you already have an active request over those dates (a first-half and a second-half request on the same day are allowed);
- the leave type needs an attachment and there is none;
- the dates work out to zero leave days;
- the balance does not cover the days, even after the forecast;
- the dates fall in a [Restricted Leave Period](/hr/functional/v2.0/leave/restricted-leave-periods) that applies to you;
- the start date is in the past and past dates are switched off in [Leave Rules](/hr/functional/v2.0/leave/leave-rules).

Superusers are exempt from the last two checks.

## **Cancel an approved leave**

You cannot cancel an approved leave outright. You ask your manager.

![Request Cancellation dialog with a reason box and a Submit button](media/my-requests-cancel.png)


*The Request Cancellation window. It has one box, **Reason for Cancellation**, and a **Submit** button.*

1. Click **Cancel** on the row or in the details view and type a reason in **Reason for Cancellation**. It is required. Then press **Submit**.
2. The status becomes **Cancel Requested**. Your reporting manager is told, and your reason is added to the request's comments.
3. Until they decide, the leave is still in force. The days stay taken and the dates still show as leave.
4. If they approve, the status becomes **Cancelled** and the days go back to your balance. If they reject, the leave returns to **Approved** exactly as it was.

You can only ask once per leave. If the cancellation is rejected you cannot ask again, so talk to your manager or HR. A leave that has already ended cannot be cancelled.

![Details of a leave request with a pending cancellation and disabled buttons](media/my-request-detail.png)

1. The details, with the status Cancel Requested
2. The buttons, now disabled

Click a row to see its details. Before you ask to cancel, the **Cancel** button is active. After you ask, it reads **Cancellation Requested** and cannot be pressed, and **Edit** and **Delete** are disabled too. The arrows at the top move to the previous or next request. A rejection reason, an attachment and a list of approvers show here too, when the request has them.

When you press **Submit** on the cancellation window, Horilla asks you to confirm: *Submit a cancellation request to your manager? The leave stays approved until it is accepted.* Press **Confirm** to send it.

## **See also**

- [Why does a leave request count the weekend as leave days?](/hr/functional/v2.0/leave/help/why-does-a-leave-request-count-the-weekend-as-leave-days)
- [Why can an employee request more leave days than the balance?](/hr/functional/v2.0/leave/help/why-can-an-employee-request-more-leave-days-than-the-balance)
- [Forecasted Leave](/hr/functional/v2.0/leave/forecasted-leave)
