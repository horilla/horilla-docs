# **Contracts**

A **contract** holds an employee's wage, pay frequency, filing status and salary structure. Payslips are worked out from it. Open it from **Payroll → Contracts**.

Go to **Payroll → Contracts**. The contract is what payroll reads. Wage, pay frequency, filing status and salary structure all live here, not on the employee record.

![Contracts list with filters, status chips and a status drop-down](media/contracts-list.png)

1. Search, Filter, Actions and Create
2. The active filters
3. The status chips
4. The status drop-down on a row
5. The edit and delete icons

The columns are Contract, Employee, Start Date, End Date, Wage Type, Contract wage, Filing Status, Salary Structure, Status and Actions. A contract is **Draft**, **Active**, **Expired** or **Terminated**. Change the status from the drop-down on the row. By default the list shows Draft and Active contracts; the chips filter by status and the filter panel adds pay frequency, filing status, dates and wage range.

![Contracts Actions menu with Export, Components and Delete](media/contracts-actions-menu.png)

1. The Actions button
2. Its menu

*The menu holds Export, Components and Delete.*

**Components** opens the pay components for the selected contracts, so you can add or change them in bulk.

## **Create a contract**

Click **Create**.

![Contract form with employee, dates, wage, filing status, salary structure and leave settings](media/contract-form.png)

1. Status
2. Contract name and Employee
3. Start and end dates
4. Wage Type and Pay Frequency
5. The salary fields and filing status
6. Salary Structure
7. The loss of pay settings

| Field | Notes |
|---|---|
| Status | Draft, Active, Expired or Terminated. |
| Contract | A name for the contract. |
| Contract start / end date | The end date is optional. |
| Wage Type | Monthly, daily or hourly. |
| Pay Frequency | Weekly, Monthly or Semi-Monthly. |
| Basic Salary (per month) | The wage for a monthly contract. |
| Hourly Wage | For hourly contracts. |
| Monthly CTC | Used by CTC Down structures. |
| Filing Status | The income tax rule that applies (see [Income Tax](/hr/functional/v2.0/payroll/income-tax)). Leave it empty and no income tax is worked out. |
| Salary Structure | The bundle of components for this person. |
| Department, Job Position, Job Role, Shift, Work Type | Optional, for reference and filters. |
| Contract Document | An uploaded copy of the signed contract. |
| Take Loss Of Pay Off Basic Pay | Takes unpaid leave off basic pay. |
| Calculate Daily Leave Amount | Works out one day's pay for unpaid leave. |
| Daily Leave Amount From / Divided By | Which amount to use and how many days to divide it by. |
| Loss Of Pay Is Pre-Tax | Whether the unpaid leave amount reduces taxable pay. |

An employee can have only one active contract. Horilla refuses a second one with the message "An active contract already exists for this employee." End or terminate the old one first. When a contract becomes active, its basic salary is also copied to the employee's work information.
