# **Payslips and Batches**

**Payslips** lists every payslip and every batch, and is where you review, approve, pay, send and edit them. Open it from **Payroll → Payslips**.

## **The Payslips tab**

Go to **Payroll → Payslips**. The page has two tabs, **Payslips** and **Batches**.

![Payslips list with tabs, toolbar, status chips and row actions](media/payslips-list.png)

1. The Payslips and Batches tabs
2. Search, filter, actions and Generate
3. The status chips
4. The row actions

The columns are End Date, Employee, Start date, Batch, Gross Pay, Deduction, Net Pay, History and Actions. The status shows as a coloured bar at the start of each row (grey for Draft, orange for Review Ongoing, blue for Confirmed, green for Paid), and the status column appears on the batch page. A payslip moves through four statuses: **Draft**, **Review Ongoing**, **Confirmed** and **Paid**. Each row has icons to download the PDF, send it by email and delete it. The demo holds 137 payslips in all. A paid payslip cannot be deleted or edited. The filter panel adds start and end date, mail sent, and gross, deduction and net pay ranges.

## **The Batches tab**

![Batches tab with the current pay period and a list of batches](media/payslip-batches-tab.png)

1. The tabs
2. The current pay period and its Change link
3. The toolbar
4. The batches

Each batch row shows Batch, Period, Pay date, People, Gross, Deductions, Net and Status. Click a batch to open it. The demo has six batches: August, September and October 2026 (Paid), November 2026 (In Review), a cancelled first attempt at November, and an empty December 2026 batch in Draft.

## **A batch**

![Batch page with status, totals and payslips](media/batch-detail.png)

1. The batch name, status and dates
2. The search, filter and Actions toolbar
3. The totals band
4. The status chips
5. The row actions

The totals band shows the number of payslips, gross, deductions, net, how many **need a look** (net pay of zero or below) and how many **failed** to generate. Fix any that need a look before approving.

![Batch Actions menu](media/batch-actions-menu.png)

1. The Actions button
2. Its menu

*The menu holds Payslip Report, Send Via Mail, Export and Delete.*

![Batch Change Status menu](media/batch-change-status-menu.png)

1. The status choices

*For an In Review batch they are Mark As Draft, Mark As Approved, Mark As Paid and Mark As Cancelled.*

A batch can be **Draft**, **In Review**, **Approved**, **Paid** or **Cancelled**. Use **Change Status** (below the toolbar) to move it; the choices depend on where the batch is now. A paid batch offers only **Mark As Approved**. When you mark a batch paid, all its payslips become Paid. A cancelled run can be reopened. Deleting a batch's last payslip takes you back to the batch list.

**Mark As Approved** on a paid batch undoes the payment. In the demo we only opened the confirmation (on the paid October 2026 batch) and cancelled it, because confirming would change real payslips.

![Confirmation to undo the payment](media/batch-undo-payment.png)

1. The question
2. "Undo the payment? The payslips go back to confirmed." and the OK button

After you press OK, the payslips return to Confirmed and can be edited again.

## **One payslip**

Click a payslip to open it.

![Payslip with earnings, adjustments, deductions, net pay and tax working](media/payslip-detail.png)

1. The mail, download and edit icons
2. The employee and pay details
3. Earnings
4. Salary Adjustments and Deductions
5. Net Pay
6. The Tax Working panel

The top band shows the badge ID, name, department and bank account. Next to the mail, download and edit icons a drop-down shows the payslip's status (*Confirmed* in the example). Below it are the **Contract Basic**, the **Adjusted Basic** (after unpaid leave), the **Paid Days** out of the days in the period, **Loss of Pay Days** and the **Taxable Gross**.

- **Earnings** lists basic pay and every allowance, ending in **Gross Pay**.
- **Salary Adjustments** shows loss of pay and what it cost.
- **Deductions** lists pre-tax deductions, other deductions and **Income Tax**, ending in **Total Deductions**.
- **Net Pay** is Gross Pay minus Total Deductions.

In the example (Tom Becker, November 2026) the earnings include an approved travel reimbursement and the deductions include a car repair loan instalment taken before tax. The **Tax Working** panel explains the income tax. For his Single filing status it takes the taxable gross for the period (11,191.67), multiplies it by 12 pay periods (134,300.04), subtracts the standard deduction of 15,000, applies the slabs and divides by 12 again, which gives 1,794.33. It also lists what was left out of the equation, such as non-taxable allowances. Hover over the small information icons next to a line to see how that line was worked out. Click the mail icon to send the payslip by email or the download icon for the PDF.

## **Edit a payslip**

While a payslip is not paid, the pencil icon (*Edit or add components*) lets you correct it.

![Edit payslip components window](media/payslip-edit-components.png)

1. The earnings
2. The tick boxes that leave a line off
3. The deductions
4. Add a line to this payslip
5. The live preview
6. Save

Change any amount, or tick a line to leave it off this payslip. When the employee has loss of pay, a **Salary Adjustments** block with the loss of pay line appears beside the deductions; this payslip has none. Use **Add a line to this payslip** for a one-off earning or deduction. The preview band shows the new gross pay, taxable gross, total deductions and net pay before you save, and **How The Income Tax Is Worked Out** opens the working for the new figures. Basic pay and loss of pay move opposite to each other, since loss of pay is taken off basic pay.

## **CTC Down payslips**

On a CTC Down payslip that comes in below the CTC, the page explains why and names the cause of any gap.
