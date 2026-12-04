# **Encashments & Reimbursements**

This page handles payouts that are not regular salary: expense reimbursements, and leave or bonus point encashments. Open it from **Payroll → Encashments & Reimbursements**.

Go to **Payroll → Encashments & Reimbursements**.

![Reimbursements list with three tabs, status chips and approve and reject buttons](media/reimbursements-list.png)

1. The tabs
2. Search, filter and Create
3. The status chips
4. The actions

There are three tabs, each with the same approve and reject buttons: **Reimbursements**, **Leave Encashments** and **Bonus Encashments**. In the demo they hold 13, 3 and 2 requests. Statuses are **Requested**, **Approved** and **Rejected**; four of the reimbursements are still waiting for a decision. A comment icon lets you add a note to a request.

![Reimbursement request form](media/reimbursement-form.png)

1. Title and Employee
2. Allowance On date
3. Attachments
4. Amount
5. Description
6. Save

A **reimbursement** is an expense claim with an attachment. When it is approved, it is added to the payslip for the *Allowance On* date.

![Leave Encashment request form with the leave balance table](media/leave-encashment-form.png)

1. Title and Employee
2. Allowance On and Leave Type
3. Available Days and Carry Forward Days
4. Description
5. The leave balance
6. Save

A **leave encashment** turns unused leave days into cash. Once an employee is chosen, the form fills in the leave type and shows a table of the employee's available and carry-forward days (in the screenshot, Daniel Okafor has 24 days of Executive Leave and none carried forward). The balance table can take several seconds to appear after you pick the employee, so wait for it before you fill in the rest. A **bonus encashment** turns bonus points into cash and shows the employee's available points at the top of the form.

On approval Horilla checks the balance. If the employee does not have enough leave or points, the request goes back to *Requested* with a short message instead of being approved. When it goes through, the amount is paid on the payslip for that date and the days or points are taken off the balance.

The rate per leave day and per bonus point is set in [Settings that affect payroll](/hr/functional/v2.4/payroll/reimbursements#settings-that-affect-payroll).

## **Settings that affect payroll**

These are in **Settings**, not in the Payroll menu.

![Encashment Settings with bonus and leave units and eligibility switches](media/settings-encashment.png)

1. Bonus Unit
2. Leave Unit
3. Enable Leave Encashment
4. Apply to all employees

Go to **Settings → Payroll → Encashment Settings**. In the demo the Bonus Unit is 20 and the Leave Unit is 245.

- **Bonus Unit** is the amount paid for each bonus point.
- **Leave Unit** is the amount paid for each day of leave.
- **Enable Leave Encashment** shows or hides leave encashment for employees, and **Apply to all employees** chooses whether everyone can use it.

The currency symbol and its position are set in **Settings → General → System Preferences** and are used on the dashboard, exports and payslips. Weekly off days are in **Settings → Organization → Weekly Off Days**.
