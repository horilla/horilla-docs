# **Payroll**

The Payroll module turns contracts, attendance and leave into payslips. You set up what each person earns and what is taken off (the **components**), group them into **salary structures**, run payroll for a period as a **batch**, review the results, and mark the batch paid. Loans, reimbursements, encashments and income tax feed into the same payslips. Open it from **Payroll** in the sidebar.

::: info About these pages
Written for Horilla 2.4.0. The screenshots come from a demo company, "Lakeside Works Inc.", with 35 employees, three salary structures, four income tax rules and payroll batches from August to December 2026 (August to October paid, November in review). Earlier checks of the behaviour were made on a separate test copy with 200 employees; where a statement rests on that copy, or was read from the product code but not run, the text says so. Money shows a `$` before the figure in the demo; on the earlier test copy the symbol came after it, which is a currency setting, not a fault.
:::

## **What is new in 2.4.0**

If you used an older version, these are the changes you will notice first.

- **Payroll runs are batches.** Payroll is run through a three-step wizard (Select Employees, Review & Regularize, Generate) and every run is saved as a **batch** with its own status.
- **Salary structures come in two modes.** *Gross Up* adds allowances on top of the wage. *CTC Down* divides the wage between the components.
- **Components are built in a three-step form** (Basics, Amount, Applies to) and can be loaded from a **library** of ready-made ones.
- **A System Defaults tab** (called *Always Applied* in the build we first tested) lists the eleven built-in pay items, such as loans, reimbursements and penalties, and lets you choose how each is taxed.
- **Arrears & Recovery** records back pay and pay taken back, with an Excel import.
- **Tax packs.** Income tax rules for India, the US and the UK can be loaded in one step, including standard deductions, rebates and cess.
- **The payslip shows its working.** A Tax Working panel explains how the income tax was worked out, line by line.
- **Pay periods are set per company**, with optional automatic payslip generation.
- **Faster generation.** Payslips are built in parallel slices with a progress dialog.
- **Python tax formulas are off by default.** Creating or editing one needs `HORILLA_ALLOW_PYTHON_TAX_FORMULAS=True` in the `.env` file.

## **How the module is laid out**

Open **Payroll** in the sidebar. The submenus are:

| Submenu | What it is for | Needs |
|---|---|---|
| Dashboard | Cost, pipeline and contribution charts | *View contract* permission |
| Payslips | Payslips and batches, and the Generate button | Visible to everyone; you only see what you may |
| Loans & Salary Advances | Loans, advances and fines | *View loan account* |
| Encashments & Reimbursements | Expense claims and encashment requests | Visible to everyone |
| Contracts | Each employee's contract | *View contract* |
| Income Tax | Filing statuses and tax slabs | *View filing status* |
| Configuration | Salary structures, allowances, deductions and more | Pay period settings permission |

A few words are used all through the module:

- **Contract** holds an employee's wage, pay frequency, filing status and salary structure. Payslips are worked out from the active contract.
- **Component** is one line on a payslip: an allowance (earning) or a deduction.
- **Salary structure** is a named bundle of components.
- **Batch** (or pay run) is a set of payslips for one period.
- **Gross pay** is basic pay plus allowances. **Net pay** is gross pay less deductions and tax.

## **Pages in this chapter**

| Page | Where | What it is for |
|---|---|---|
| [Payroll Dashboard](/hr/functional/v2.0/payroll/dashboard) | **Payroll → Dashboard** | Payroll cost, payslip pipeline and contribution charts |
| [Contracts](/hr/functional/v2.0/payroll/contracts) | **Payroll → Contracts** | Each person's pay terms |
| [Run Payroll](/hr/functional/v2.0/payroll/run-payroll) | **Payroll → Payslips → Generate** | The three-step wizard that creates a batch of payslips |
| [Payslips and Batches](/hr/functional/v2.0/payroll/payslips) | **Payroll → Payslips** | Payslips, batches, statuses and editing a payslip |
| [Loans & Salary Advances](/hr/functional/v2.0/payroll/loans) | **Payroll → Loans & Salary Advances** | Loans, advances and fines repaid through payslips |
| [Encashments & Reimbursements](/hr/functional/v2.0/payroll/reimbursements) | **Payroll → Encashments & Reimbursements** | Expense claims, leave and bonus point encashment |
| [Income Tax](/hr/functional/v2.0/payroll/income-tax) | **Payroll → Income Tax** | Filing statuses, tax slabs and country tax packs |
| [Payroll Configuration](/hr/functional/v2.0/payroll/configuration) | **Payroll → Configuration** | Salary structures, allowances, deductions, system defaults, arrears and pay periods |
| [Contributions](/hr/functional/v2.0/payroll/contributions) | `/payroll/contributions/` (not in the sidebar) | What was withheld and what the employer owes |
| [Frequently Asked Questions](/hr/functional/v2.0/payroll/faq) | | Short answers to common payroll questions |

## **Who can do what**

| Action | Needs |
|---|---|
| Open the dashboard and contracts | *View contract* |
| Create or change contracts | *Add* or *change contract* |
| View loans | *View loan account* |
| Open Income Tax | *View filing status* |
| Open Configuration | The pay period settings permission |
| Change encashment settings | *Change encashment general settings* |

Employees can see their own payslips, requests and reimbursements without these permissions.
