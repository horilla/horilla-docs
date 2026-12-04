# **Policies and Discipline**

**Policies & Discipline** holds company policies, an FAQ, disciplinary actions and penalties.

Go to **Employee → Policies & Discipline**. There are four tabs: **Policies**, **FAQ**, **Disciplinary Actions** and **Penalty**.

## **Policies**

![Policies tab with a grid of policy cards](media/policies-list.png)

1. The tabs
2. Search and Create
3. A policy card
4. The edit and delete icons
5. View Policy

Each card is a company policy with a title and a rich-text body. **View Policy** opens it in full, with its attachments. PDFs and images preview inline.

![Policy Creation form](media/policies-create-form.png)

1. Title
2. Body
3. Attachments
4. Publish to all
5. Save

**Publish to all** shows the policy to every employee. Without it only people with permission to view policies can see it. It is quietly left out of everyone else's list.

## **FAQ**

![FAQ categories](media/policies-faq.png)

1. The tabs
2. Actions and Create
3. The FAQ categories

FAQs are grouped into categories. In the sample company they are US Benefits, PTO and Time Off, Expense Reports, Payroll and Taxes, and IT and Equipment. Click **View FAQs** on a card to read or add the questions in it.

## **Disciplinary Actions**

![Disciplinary Actions tab](media/policies-disciplinary-actions.png)

1. The tabs
2. Search, filter and Create
3. The list
4. The row actions

Use this tab to record warnings, suspensions or dismissals. One action can apply to several employees at once.

![Take An Action form](media/policies-disciplinary-action-form.png)

1. Employees
2. Action
3. Description
4. Start date
5. Attachment
6. Save

The **Action** list comes from the action types in [Configuration](/hr/functional/v2.4/employee/configuration). If an action type has **Login Block** on, Horilla enforces it:

- A **suspension** blocks the employee's login for the number of days or hours chosen, then restores it.
- A **dismissal** blocks the login from the start date onward.

Removing someone from an action, or deleting the action, restores their access. Each employee gets a notification when an action is taken. This enforcement was read from the product code (a scheduled job checks it); we did not run a suspension.

## **Penalty**

![Penalty tab](media/policies-penalty.png)

1. The tabs
2. Search, filter and Create
3. The penalties

Penalties are charged for late arrivals, early departures and leave. The columns are Employee, Penalty Type, Applied For, Date, Leave Type, Deduct Leave, Deducted From CFD (carry-forward days) and Penalty amount.

![Create Penalty form](media/policies-penalty-form.png)

1. Employee
2. Leave Type and Deduct Leave
3. Deduct From Carryforward
4. Penalty Amount
5. The rules
6. Save

The form lists its own rules: pick an employee to see their leave balance, the leave type is optional when *Deduct Leave* is 0, you cannot deduct more days than they have, and the penalty amount is taken from the payslip for that date.
