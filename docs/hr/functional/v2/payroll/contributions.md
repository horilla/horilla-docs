# **Contributions**

The **Contributions** page totals what was withheld from employees and what the employer owes, for any date range.

The **Contributions** page totals what was withheld from employees and what the employer owes, for any date range. It is not in the sidebar in 2.4.0, but it is available at `/payroll/contributions/` and its figures also feed the dashboard.

![Contributions page with filters, totals and a component table](media/contributions-page.png)

1. Export
2. The From, To and status filters
3. The totals for withheld, employer share and amount to remit
4. The table by component

A component appears here when its employer contribution is a percentage above zero or a formula. The figures are read from the payslips as issued, not worked out again. The page opens on the current month, which has no payslips yet, so set the dates first. In the screenshot the dates are 1 January to 31 December 2026 and the status is set to Paid: the page counts 111 payslips for 37 employees and lists three components, Social Security (6.2%), 401(k) Contribution (4.0% employer) and Medicare (1.45%). Withheld from employees is $133,821.01, the employer share $114,566.64, and the amount to remit $248,387.65. Changing the dates does not change the count (1 August to 31 October gives the same 111). The dashboard's This Year view shows 102 paid payslips because the batches show 34 active employees each, while their payslip lists hold 37 (the figure beside *Select*): Contributions counts every paid payslip, so the three extra payslips per batch (9 in all) look like those of employees who are not in the active list.
