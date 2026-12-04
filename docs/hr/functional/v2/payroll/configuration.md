# **Payroll Configuration**

**Payroll → Configuration** holds the building blocks of pay. It has six tabs, and the page opens on the last tab you used.

Go to **Payroll → Configuration**. It has six tabs, and the page opens on the last tab you used.

## **Salary Structures**

![Salary Structures tab listing three structures](media/configuration-salary-structures.png)

1. The tabs
2. Search and Create
3. The structures
4. The employees on each

A **salary structure** is a named set of allowances and deductions. Assign it to an active contract and the employee gets everything in it. The list shows each structure's Title, Allowances, Deductions and the employees on it. The demo has three: US Hourly - Non-Exempt, US Sales - Base plus Commission and US Salaried - Exempt.

![Create Salary Structure form with mode and component list](media/salary-structure-form.png)

1. Title and Structure Mode
2. The component search
3. The component list
4. Save

The **Structure Mode** matters:

- **Gross Up**: the wage is basic pay and the allowances add to it.
- **CTC Down**: the wage is the gross and the components divide it.

Tick the components to include. The table shows each one's sequence, type (earning, pre-tax deduction or deduction), calculation and when it applies. Components are worked out from the top down, and a component can only use ones listed above it.

![Salary structure details with components, employees and an example calculation](media/salary-structure-detail.png)

1. The summary chips
2. The note on how basic pay is read
3. The tabs for components, employees and an example calculation
4. The component list
5. Duplicate, Edit and Delete

Click a structure to see its details. The example is US Salaried - Exempt, a Gross Up structure with 3 earnings, 4 deductions and 22 employees. Each component shows whether it prorates, whether it counts toward CTC, whether it is taxable, its ceiling and when it applies. The note under the chips explains where basic pay comes from for this structure. The **Employees** tab lists who is on it, and **Example calculation** works through a sample salary. **Duplicate** copies the structure.

## **Allowances**

![Allowances tab with a table of earnings](media/configuration-allowances.png)

1. The tabs
2. Search, view, filter, actions and Create
3. The chips for Taxable, Non Taxable, Fixed and Not Fixed
4. The allowances

The columns are Allowance, Code, Taxable, Calculation and Applied To. The demo has five allowances: Annual Performance Bonus (25% of basic), Overtime Pay, Sales Commission (10% of basic, Sales department only), Home Office Stipend and Commuter Benefit (not taxable). Click **Actions → Add from library** to load ready-made components.

![Component library with India earnings and a PF deduction](media/component-library.png)

1. The list of ready-made components
2. The reminder that rates change
3. Add selected

Each library item is created as an ordinary allowance or deduction that you can edit. Items you already have are marked *Already added* and nothing is overwritten.

Click **Create** for a new allowance. The form has three steps.

![Allowance form step 1 Basics](media/allowance-form-basics.png)

1. The steps
2. Title and Sequence
3. Code and One Time Date
4. The Taxable and This Is Basic Pay switches
5. The buttons

**Basics:** a title, a **Sequence** (the order it is worked out in), a code, an optional one-time date, whether it is **Taxable** and whether it **is basic pay**.

![Allowance form step 2 Amount](media/allowance-form-amount.png)

1. The Fixed switch
2. Amount
3. The explanation of how it works out
4. The buttons

**Amount:** either a **fixed** amount or a rate **based on** something else. The choices are Basic Pay, Percentage of Another Component, Custom Formula, Balance of CTC, Children, Regular Overtime, Week Off Overtime, Holiday Overtime, Shift, Work Type and Attendance. A box explains the result in plain words. You can also set an upper limit.

![Allowance form step 3 Applies to](media/allowance-form-applies-to.png)

1. Who gets it
2. The employee table
3. The conditions
4. The buttons

**Applies to:** who gets it. Employees on a structure that holds the component get it automatically. Tick other people to give it to them outside a structure, or choose **All Employees**, a department, a job position or a job role. Under **When it applies** you can add rules such as "Basic pay is greater than ..." and add more than one. A rule that is not met leaves a zero line on the payslip instead of dropping it.

## **Deductions**

![Deductions tab](media/configuration-deductions.png)

1. The tabs
2. The toolbar
3. The chips for Pretax, Fixed and Not Fixed
4. The deductions

Deductions use the same three-step form and the same rules. The demo has six: Health Insurance Premium and 401(k) Contribution (pre-tax) and four taxes (Social Security, Medicare, Illinois income tax and a second state income tax that applies to 10 employees). They add a few things:

- **Pretax** deductions come off before tax is worked out.
- They can be based on **Basic Pay**, **Gross Pay**, **Taxable Gross Pay**, **Net Pay**, another component or a custom formula.
- An **employer contribution** is a reporting figure. It never reduces the employee's pay.

Deductions are worked out in **Sequence** order. If one deduction reads the value of another, give the one it reads the lower sequence number.

## **System Defaults**

![System Defaults tab listing the built-in pay items](media/configuration-always-applied.png)

1. The tabs
2. The introduction
3. The eleven built-in items
4. The Tax column

Eleven pay items exist in every company and cannot be added or removed: **Loan**, **Salary advance**, **Reimbursement**, **Arrears**, **Leave encashment** and **Bonus point encashment** (earnings), and **Loan repayment**, **Salary advance repayment**, **Fine**, **Attendance penalty** and **Recovery** (pre-tax deductions). What you can change is how each one is taxed. The page shows each item's type, tax treatment and a one-line description.

## **Arrears & Recovery**

![Arrears and Recovery tab with draft and confirmed entries](media/configuration-arrears-recovery.png)

1. The tabs
2. The toolbar
3. The entries
4. The Applied In column

Use this for back pay (**Arrears**) or money to take back (**Recovery**) that is not part of a loan. An entry reaches a payslip only once it is **Confirmed**. The columns are Employee, Type, Title, Amount, Pay Date, Status and Applied In (*Applied*, *Pending* or *Not Applied*). In the demo there are 8 entries: six Confirmed and Applied ones, mostly sales commission arrears, and two Draft ones (an arrears award and an overpaid-leave recovery) that show *Not Applied*.

![Arrears & Recovery form](media/arrears-recovery-form.png)

1. Employee and Type
2. Title and Pay Date
3. Amount and Taxable
4. Status
5. Reason
6. Save

Set **Taxable** to Yes or No, or leave it to follow the standard treatment for that item. New entries start as Draft.

![Arrears and Recovery Actions menu with Import and Delete](media/arrears-recovery-actions-menu.png)

1. The Actions button
2. Its menu

*The menu holds Import and Delete.*

**Import** takes an Excel file. Download the template and fill in Badge ID, Type (Arrears or Recovery), Title, Amount above zero, Pay Date (YYYY-MM-DD), Taxable / Pre-Tax (Yes, No or empty) and an optional Reason. The file is previewed and checked before anything is saved, and every imported row starts as a Draft.

## **Pay periods and automatic payslips**

![Payslip Auto Generation tab with one company](media/payslip-auto-generation.png)

1. The tabs
2. Search and Create
3. The company's pay period
4. The row actions

Each company has one pay period setting. In the demo, Lakeside Works Inc. uses the calendar month (starting on the 1st), pays on the last day of the period and has automatic generation switched off. The icons on a row run the period now, edit it or delete it.

![Pay period form](media/pay-period-form.png)

1. This period and pay date
2. Period Runs
3. Pay Day
4. Generate Payslips Automatically
5. Company
6. Save

- **Period Runs** is either the *calendar month* (starting on the 1st) or a cycle that starts on a day you choose.
- **Pay Day** is the last day of the period or a fixed day.
- **Generate Payslips Automatically**, when on, creates Draft payslips for the company's employees on the day after each period ends. A period is claimed before it is generated, so two runs never produce the same period. Needs Horilla's scheduler process to be running.
