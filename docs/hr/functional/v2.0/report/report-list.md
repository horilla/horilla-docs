# **The 34 Reports**

Every report in the catalog, in five groups, with what it shows and the names of the cards at the top of each one.

The tables below list every report in the catalog, in the order of its group. **Address ending** is the last part of the report's address, used in [Open a report on its own page](/hr/functional/v2.0/report/open-a-report). **Key figures** are the names of the cards at the top of each report. The report names, descriptions and card names were checked against the report list in the product code, and the numbers of reports in each group (9, 6, 7, 8 and 4) match the catalog on the demo workspace. We opened five of the reports on the demo workspace and walked through them (see [Report walkthroughs](/hr/functional/v2.0/report/walkthroughs)); for the rest, the card names come from the product code.

Several reports carry a warning in their own description, such as *no voluntary split* or *a proxy*. Read the description before quoting a number outside the company.

## **Workforce**

All nine need *view employee*.

| Report | Address ending | What it shows | Key figures |
|---|---|---|---|
| Workforce Composition | `workforce-composition` | Headcount and how it splits by department, employee type, job position and location. Click a row of the detail table to see the people. | Headcount, FTE (proxy), Departments, Job positions |
| Diversity Snapshot | `diversity-snapshot` | Gender and age bands, plus the leadership mix. The description says *authorized roles only*; in the product code the only gate is *view employee*. | Headcount, Male %, Female %, Other / unspecified % |
| Tenure & Longevity | `tenure-longevity` | Average length of service and tenure bands by department. | Avg tenure (yrs), With joining date, Under 1 year, 10+ years |
| Turnover (All Exits) | `turnover-attrition` | Hires against all exits over a rolling six months, with the turnover rate and first-year exits. Own layout. Click a card, a column or a department to see the people. | Turnover rate (6m), Exits (6m), Hires (6m), Net change, First-year exits |
| Joiners & Leavers | `joiners-leavers` | Who joined and who left in the period, with the exit source, the net change and a month-end headcount trend. Click to see the people. | Joiners, Leavers, Net change, Closing HC (proxy) |
| Span of Control | `span-of-control` | Managers, the average number of direct reports and the manager-to-headcount ratio. | Managers, Avg span, Manager ratio, Active headcount |
| Headcount Bridge | `headcount-bridge` | Opening headcount plus joiners minus leavers equals closing headcount. | Opening, Joiners, Leavers, Closing (bridge) |
| Exit Analysis | `exit-analysis` | Exits by source, by department and by length of service at exit. There is no voluntary or involuntary split yet. Click to see the people. | Exits, Exit sources, Top source, Departments |
| New-Hire 90-Day Attrition | `new-hire-90-day-attrition` | The share of the period's joiners who left within 90 days of joining. Click to see the people. | 90-day attrition, Cohort joiners, Early exits, Retained past 90d (proxy) |

## **Time & Leave**

| Report | Address ending | What it shows | Key figures |
|---|---|---|---|
| Attendance Summary | `attendance-summary` | Present days, late arrivals and overtime, with a department breakdown. Needs *view attendance*. | Active headcount, Present employee-days, Late comes, OT hours |
| Absenteeism Rate | `absenteeism-rate` | Unscheduled absence against the days people were expected at work. Holidays and company leave are taken out, and approved leave is not counted as absence. Needs *view attendance*. See the note under [What is new in 2.4.0](/hr/functional/v2.0/report#what-is-new-in-2-4-0) for the change after 2.4.0. | Latest month rate, 6-month avg, Active headcount, Absent days (latest) |
| Overtime Analysis | `overtime-analysis` | Overtime hours by department. Names of individual employees are only shown when the address ends with `?include_names=1` and the person can change attendance (read from the product code; we did not run it). Needs *view attendance*. Click to see the people. | Total OT hours, Approved OT hours, Employees with OT, Departments, Top 5 share, Top 10 share |
| Leave Planning (Used vs Entitlement) | `leave-utilization` | Leave days approved in the period against the current entitlement. It is a planning ratio, not a message to individual employees. Needs *view leave request*. | Period used / entitlement, Days used (period), Entitlement snapshot, Leave types |
| Open Leave Balance (Days) | `leave-liability` | Leave still open, in days (available plus carried forward), by leave type and department. It is days, not money. Needs *view leave request*. Click to see the people. | Open balance (days), Leave types, Departments, Employees with leave |
| Unscheduled Absence | `unscheduled-absence` | Unscheduled absence for the period, calendar-aware. Needs *view attendance*. | Unscheduled absence rate, Absent days, Expected days, Approved leave days |

## **Payroll**

All seven need *view payslip*, or the extra permission named in the table in [Where Reports is and who sees it](/hr/functional/v2.0/report#where-reports-is-and-who-sees-it). Amounts on these reports are shown as plain numbers, without a currency sign or thousands separators.

| Report | Address ending | What it shows | Key figures |
|---|---|---|---|
| Labor Cost Summary | `labor-cost-summary` | Gross, net and deductions by department, with a monthly trend. The employer cost is the gross pay until employer contributions are modelled. | Gross pay, Net pay, Deductions, Gross (employer cost proxy) |
| Cost Composition | `cost-composition` | How the allowances and deductions are made up, by pay component. | Allowances total, Deductions total, Allowance components, Deduction components |
| Payroll Headcount Cost | `payroll-headcount-cost` | Gross cost per active employee and average pay, by department. | Cost per head (proxy), Avg net pay, Active headcount, Total gross |
| Payslip Register | `payslip-register` | A confidential list of the period's payslips. Treat the named pay rows as for the payroll team only. Click to see the rows. | Payslips, Gross total, Net total, Shown rows |
| Payroll Readiness | `payroll-readiness` | Active employees who cannot be paid: no bank details, or no active contract. An empty report is good news. | Cannot be paid, Missing bank details, No active contract, Ready to pay |
| Loan & Advance Ledger | `loan-advance-ledger` | Outstanding loans and advances: the amount issued, what was recovered and the balance. | Outstanding balance, Total issued, Running accounts, Accounts |
| Reimbursement Register | `reimbursement-register` | Reimbursement and encashment claims by type and status, with the amount still pending before a payroll run closes. | Pending amount, Claims, Total claimed, Approved |

## **Talent**

The seven recruitment reports need *view recruitment*.

| Report | Address ending | What it shows | Key figures |
|---|---|---|---|
| Recruitment Funnel | `recruitment-funnel` | Candidates at each stage in the period (a snapshot, not a path from one stage to the next) and where they came from. Click to see the candidates. | Candidates, Hired, Hired / candidates, Open requisitions |
| Time to Hire / Fill | `time-to-hire` | Average and median days from application to joining, and how long open requisitions have waited. | Avg days to hire, Median days to hire, Hires measured, Oldest open (days) |
| Offer & Acceptance | `offer-acceptance` | Offer letters by status and the acceptance rate. | Offers touched, Accepted / joined, Rejected, Acceptance rate |
| Onboarding Progress | `onboarding-progress` | Stage and task completion for candidates who started onboarding in the period. | Onboardees (period), Task completion, Total tasks, Stages tracked |
| Objective & KR Health | `performance-distribution` | Status and progress of objectives and key results. It is not a rating curve. Needs *view objective*. | Objectives, Key results, On track, Behind / at risk |
| Pipeline Aging | `pipeline-aging` | How long open candidates have waited since they applied, by stage. | Open candidates, Stale 31+ days, Avg age (days), Stages |
| Source Quality | `source-quality` | Hire rate by candidate source. Referral is counted first, so nobody is counted twice. | Sources, Best source, Candidates, Hired |
| Quality of Hire (90-day retention) | `quality-of-hire` | How many of the period's hires are still here after 90 days. It is not a performance score. | 90-day retention, Hires measured, Retained, Early exits |

## **Compliance**

| Report | Address ending | What it shows | Key figures |
|---|---|---|---|
| Asset Register | `asset-register` | Assets by status and how long each assigned asset has been held. Useful as an offboarding recovery check. | Assets tracked, Currently assigned, Held over 180 days, In use |
| Audit Activity | `audit-activity` | The volume of the global audit log by action and model. It is not limited to one company. | Log entries, Models touched, Action types, Deletes |
| Contracts & Document Expiry | `visa-contract-expiry` | Contracts that are ending and documents with an expiry date. Horilla guesses *visa-like* from the document title, so it is not a legal visa register. | Contracts ending, Visa-like documents, Other expiring documents, Rows listed |
| Document Expiry Aging | `document-expiry-aging` | Overdue and upcoming document expiries in age buckets, with a 90-day look ahead. | Items tracked, Overdue, Due ≤30 days, Listed below |

Two older report names still work if you have them in a bookmark or an old saved schedule: `ot-concentration` opens Overtime Analysis and `document-expiry` opens Document Expiry Aging (read from the product code; we did not run it).
