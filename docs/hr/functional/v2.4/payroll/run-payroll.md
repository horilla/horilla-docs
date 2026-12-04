# **Run Payroll**

**Run payroll** is the three-step wizard that turns the period's attendance into a batch of payslips. Open it from **Payroll → Payslips**, then **Generate**.

Go to **Payroll → Payslips** and click **Generate**. This opens the **Run payroll** wizard.

![Run payroll step 1 with batch name, period dates and employee scope](media/payroll-run-step1.png)

1. The period fields
2. The choice of everyone or specific employees
3. Review & Regularize

**Step 1: Select Employees.**

- **Batch Name** defaults to the month name. The screenshot shows *December 2026*, after we changed the start date.
- **Period Start** and **Period End** follow the company's pay period. Change the start date and the end date moves with it.
- Choose **Everyone with an active contract** or **Specific employees**.

Anyone without an active contract, and anyone who already has a payslip for the period, is listed as *excluded* on the next step instead of being dropped without a word. When we reviewed November 2026 in the demo, every one of the 35 employees already had a payslip, so the review showed *Nobody in this batch can be given a payslip* and listed all 35 under *Not included*.

**Step 2: Review & Regularize.**

![Review step with counters and an attendance table](media/payroll-run-step2.png)

1. Generate button
2. The steps
3. The four counters
4. The attendance table
5. The row actions

This step shows attendance for the period so problems can be fixed before anyone is paid. The counters are:

- **Will be paid** is the number of employees who will get a payslip.
- **Blocked** are people with a problem that must be fixed first, for example attendance conflicts.
- **Few paid days** are people with fewer than 10 paid days. It is a warning, not a block.
- **Excluded** are people for whom no payslip is possible.

The table lists Present, Paid leave, Unpaid leave, Absent, Week off, Holiday, Working days, Paid days and Overtime for each person. Use the row icons to open that person's attendance or to regularise it. In the screenshot (December 2026, reviewed on the first day of the month) all 35 employees will be paid and none is blocked, excluded or flagged *Few paid days*. Most people show 10 paid days (7 week-off days and 3 holidays, with nothing worked yet); Daniel Okafor has 4 days of paid leave and 14 paid days. Set **Weekly Off Days** under Settings first, or every weekend counts as absent.

::: info After 2.4.0: counted per person from the roster
(read from the source of 2 December 2026; not run). *Week off*, *Holiday* and *Working days* in this table are now worked out for each person, not once for the whole company. A day counts as a week off for someone when the roster says so: a published day off set by hand, a weekly off day from Settings, or a shift that has no schedule on that weekday. A holiday counts for a person only if it applies to everyone or lists them. So two people in the same company can have different working days in the same month, for example when one works a Saturday shift. Absence and unpaid-leave counts (an unpaid leave over a weekend deducts only the working days) follow the same answer, and the source carries a new end-to-end test that checks a month of payslips against the roster. **One thing is not per person yet:** a few day-wage calculations, such as the divisor when pay is spread over working days, still count the company-wide working days without the person's roster (read from `payroll/methods/methods.py`). A draft (unpublished) roster entry is ignored everywhere. See the [Employee chapter](/hr/functional/v2.4/employee), section *After 2.4.0: the roster decides who works when*. The advice to set Weekly Off Days first still holds for people whose shift has a schedule on weekends.
:::

**Step 3: Generate.** Click **Generate 35 Payslips** (the number follows the *Will be paid* counter). Horilla builds the payslips in parallel slices and shows a progress dialog. A run for 200 people took a few minutes on the earlier local copy. We did not press Generate in the demo, because it would create real payslips. The result is a new batch.

## **Automatic runs**

You can let Horilla create the payslips for you. See [Pay periods and automatic payslips](/hr/functional/v2.4/payroll/configuration#pay-periods-and-automatic-payslips).
