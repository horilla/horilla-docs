# **Income Tax**

**Income Tax** holds the filing statuses: the named tax rules that payroll applies to each contract. Open it from **Payroll → Income Tax**.

Go to **Payroll → Income Tax**. A **filing status** is a named tax rule. Assign one to a contract and Horilla works out that person's income tax on every payslip.

![Filing statuses list with summary figures and a table of rules](media/income-tax-list.png)

1. Search, Actions and Create
2. The summary band
3. The list of filing statuses
4. The row icons

The summary band shows how many filing statuses exist, how many contracts they cover, how many contracts have **no filing status** (and so pay no income tax) and how many statuses are *not configured* (no slabs and no formula). If any contract has no filing status, a red notice at the top says so.

The table shows each rule's name, how the tax is worked out (the number of slabs, standard deduction, rebate or cess), what it applies to (usually **Taxable Gross Pay**), its top rate and how many contracts use it. The demo has four rules: Head of Household, Married Filing Jointly, Married Filing Separately and Single. Together they cover all 35 contracts (2, 11, 0 and 22).

![Expanded filing status showing slabs and the steps in order](media/income-tax-expanded.png)

1. The expand link
2. The slabs and adjustments
3. The steps in plain English

Click **How this works the tax out** under a row to see its slabs and each step in order. For example, the Single rule in the screenshot takes the employee's Taxable Gross Pay for the period scaled to a year, subtracts a standard deduction of 15,000, applies seven slabs (10% on the first 12,000 up to 37% above 626,000), charging each band's rate only on the part of income inside it, and scales the yearly figure back to the pay period. Rules that also have a rebate or cess, such as the India regimes, list those steps too.

## **Load a country's rules**

![Income Tax Actions menu with Load a country's rules](media/income-tax-actions-menu.png)

1. Actions
2. The Load a country's rules option

![Tax pack picker with India and United States rules](media/tax-pack-picker.png)

1. The ready-made rules
2. The reminder to check rates
3. Load selected

The picker offers ready-made rules for India (new and old regime, FY 2025-26), the United States (single and married filing jointly, 2025) and the United Kingdom (PAYE for England and Northern Ireland, 2025-26). Tick the ones you want and click **Load selected**. Anything already loaded is marked *Already loaded* and is left alone. Tax rates and limits change every year, so check each one against the current law before paying anyone.

You can also click **Create** to write your own filing status with slabs. A formula written in Python is switched off unless the server is started with `HORILLA_ALLOW_PYTHON_TAX_FORMULAS=True`. Formulas already stored keep running.

Income tax works alongside, and is added to, any deduction you mark as a statutory deduction in Configuration. Nothing joins them into one tax figure.
