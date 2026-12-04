# **Leave Configuration**

**Configuration** is where leave types and multiple approval rules are defined.

Go to **Leave → Configuration**. It has two tabs: **Leave Types** and **Multiple Approval Rules**.

## **Leave Types**

A leave type defines a kind of leave and how it behaves. It sets pay, the allowance, resets and carryforward, whether it needs approval, and which days count against the balance.

![Leave Types list with tabs, search, filter, create, paid and unpaid chips, the payment and conditions columns and row actions](media/types-list.png)

1. The tabs
2. Search
3. Filter
4. Create
5. The Paid and Un Paid chips
6. The Payment column
7. The Conditions column
8. The row actions

The columns are Leave Type, Payment (such as *Paid*, *Unpaid* or *Custom (50%)*), Total Days, Approval, Carry Forward, Encashable and Conditions. The two chips above the table filter by payment type. The row icons are, from left to right:

- **Assign** gives the leave type to one or more employees.
- **Run missed resets** is greyed out unless some balances of this type are overdue. Its tooltip says why.
- **Update** opens the edit form.
- **Delete** removes the leave type.

### **Leave type details**

Click a row. Our example, Executive Leave, has every option switched on except conditions.

![Details of the Executive Leave type with custom pay, yearly reset and carryforward that expires](media/types-detail.png)

1. The name
2. The balance, reset and carryforward fields
3. The expiry duration
4. Payment, approval and exclusions
5. The conditions
6. Assign, Edit and Delete

The view shows Total Days, Reset with its period, month and day, Carryforward Type with the maximum and expiry duration, Payment Type, Require Approval, Require Attachment, the two exclusion switches, Encashable and Conditions. **Period In** is an internal field that is always days. **Assign** here works the same as on the list.

### **Create a leave type**

Click **Create**. The form has two steps, **Basic Details** and **Leave Rules**. Move between them with **Next** and **Previous**, or click the step headers. Everything is saved together when you press **Save** on the last step. A step with a problem shows a red flag on its header.

![Create Leave Type, step 1, with name, custom payment, request rules, exclusions and icon](media/types-create-basic.png)

1. Payment Percentage

*It appears only when Leave Payment is Custom. This is step 1, Basic Details.*

**Basic Details**

- **Name** — the leave type's name, shown everywhere in the app.
- **Leave Payment** — **Paid**, **Unpaid** or **Custom**. Paid leave is not deducted from the payslip, unpaid leave is loss of pay, and Custom pays only a share of the day.
- **Payment Percentage (1)** — shown for Custom only. It is the share of the daily pay for each day of this leave, from 0 to 100, and it is required.
- **Require Approval** — on by default. With it off, a request is approved the moment it is submitted and the days come off at once.
- **Require Attachment** — makes employees attach a document, such as a medical certificate.
- **Encashable** — lets unused days be paid out as cash.
- **Exclude Company Weekoff** — leaves weekly off days and the employee's roster off days out of the count.
- **Exclude Holidays** — leaves out public holidays that apply to that employee.
- **Icon** — an optional JPG, PNG or SVG. Without one, an avatar from the name is used.

The two exclusion switches are independent. A half day that lands on an excluded date takes off half a day. If every day of a request is excluded, the request cannot be submitted.

![Create Leave Type, step 2, with reset set to yearly and carryforward that expires](media/types-create-rules.png)

1. Reset Month and Reset Day
2. The carryforward fields
3. The expiry fields

*They depend on the Reset Period, and the expiry fields appear only for Carry Forward with Expire. This is step 2, Leave Rules.*

**Leave Rules**

- **Limit Leave Days** — on by default and shows **Total Days**. Turn it off for an unlimited leave type. Balances then show **No Limit**, any request fits, and no Total Days or reset fields are shown.
- **Total Days** — the allowance. If the type resets, it is what each reset restores.
- **Reset Leave Balance** — turns on automatic resets.
- **Reset Period** — **Yearly**, **Monthly**, **Weekly** or **Custom**. It changes the fields next to it **(1)**: **Reset Month** and **Reset Day** for yearly, **Reset Day** for monthly, **Reset Weekday** for weekly, or **Custom Reset Days** for a plain number of days. **Reset Day** offers 1st to 31st and **Last Day**.
- **Carryforward Type (2)** — shown when Reset is on. **No Carry Forward** loses unused days. **Carry Forward** keeps them up to **Carryforward Maximum**, and an empty maximum carries everything. **Carry Forward with Expire** keeps them for a limited time and reveals the expiry fields.
- **Expiry Method (3)** — **First Expiry Date**, where everyone's carried days expire on one shared date, or **Employee Assignment Date**, where each person's expiry counts from their own assigned date and **First Expiry Date** is not shown. After the date passes, the next expiry is one duration later.
- **First Expiry Date (3)** — the shared expiry date for the First Expiry Date method.
- **Carryforward Expires In** and **Carryforward Expiry Period (3)** — the duration and its unit (Day, Month or Year). The duration must be above zero.

### **What happens when you save**

- A changed reset schedule moves the next reset date of existing balances, except balances whose reset is already due and balances brought forward by a forecasted leave.
- A changed First Expiry Date applies to everyone, so all employees still expire together.
- Total Days and the carryforward settings apply from the next reset. Days already used or carried forward are not recalculated.

### **Assign a leave type**

![Assign Leave window with four employees picked and a Leave Days table](media/types-assign.png)

1. The Leave Days table

*It appears after you pick people. This is the Assign Leave window.*

- **Employee** — the people to give this leave type to. Type a name and click the match. You can pick several. The picker has a **Filter** shortcut.
- **Leave Days (1)** — a table with a box for each person you pick, pre-filled with the leave type's Total Days. Change it to start someone on a different number of whole days. Here Marcus Johnson starts with 3 days instead of 24.

An employee who already has a balance of this type is skipped with a message.

### **Run missed resets**

![Run missed resets confirmation](media/types-run-missed-resets.png)


*The Run missed resets window, with the message and the **Confirm** and **Cancel** buttons.*

The window says how many balances need a reset. Confirm and Horilla applies every overdue reset and expiry for that leave type. It then reports how many were **Reset**, **Not due** and **Failed**, with each person's balance before and after. One failure does not stop the others. These resets are recorded as **Manual**. It needs permission to change leave types.

### **Eligibility conditions**

A leave type can carry conditions that decide who it can be assigned to. They are checked when you assign it, from either Assign action or from **Create** on Leave Balances. A person who does not qualify is skipped with a warning.

| Condition | A person is eligible when |
|---|---|
| **Gender** | their gender matches the value |
| **Marital Status** | their marital status matches the value |
| **Nationality** | their country matches the value |
| **Department** | their department matches the value |
| **Employment Type** | their employment type matches the value |
| **Grade** | their job position matches the value |
| **Once Per Employment** | they do not already have a balance of this leave type |

Matching ignores upper and lower case. A person with no value recorded for that field is not blocked by it. All the conditions must pass. The **Conditions** column shows what each leave type has.

## **Multiple Approval Rules**

A rule sets a chain of approvers instead of only the reporting manager. For example it can require both a team lead and a department head to approve a leave of more than a few days. A rule is matched by **department** and the number of days requested. It is not tied to a leave type.

When a rule matches a request, the chain replaces the usual approval by the reporting manager. Only the people in the chain can approve that request. If the employee's reporting manager should still take part, add **Reporting Manager** as one of the steps.

Open the **Multiple Approval Rules** tab.

![Multiple Approval Rules list with search, filter, create, the approval managers column and row actions](media/rules-list.png)

1. Search
2. Filter
3. Create
4. The Approval Managers column
5. The row actions

The columns are Department, Condition Field, Condition Operator, Condition Value, Approval Managers and Company.

![Create Multiple Approval Condition form with a range condition and an extra manager row](media/rules-create-form.png)

1. Starting Value and Ending Value
2. Add Manager

*The two values replace the single value box when the Range operator is chosen, and Add Manager adds a step to the chain.*

- **Department** — the rule matches only requests from this department.
- **Condition Field** — today the only choice is **Leave Requested Days**.
- **Condition Operator** — Equal, Not Equal, Range, Less Than, Greater Than, Less Than or Equal To, Greater Than or Equal To, or Contains.
- **Condition Value** — the number to compare with. With **Range (1)** you enter a **Starting Value** and an **Ending Value** instead, and a request matches when its days fall between them, inclusive. The days compared are the days actually charged, after excluded holidays and week-offs.
- **Approval Manager** — the first approver. Choose **Reporting Manager** or a named person.

Click **Add Manager (2)** for each further step. Every added row has its own picker and a delete icon. There is no drag to reorder, so remove and re-add a row to change the order. You can mix named people and **Reporting Manager** in one chain.

![Details of a rule that needs three approvers in order](media/rules-detail.png)

1. The department
2. The fields
3. The rule in plain words
4. Edit and Delete

How it works when someone asks for leave:

1. The first approver is told and must approve before anyone later sees it.
2. When they approve, the next approver is told, and so on.
3. The leave becomes **Approved**, and the days come off, only when the last approver signs.
4. If any approver rejects, the whole request is rejected at once.

A superuser can approve or reject at any step. If the employee is named as their own approver, that step is marked approved so the chain does not stall. Only one rule applies per request, the first one that matches the department, so avoid overlapping rules. This is separate from a leave type's own **Require Approval** switch. Editing or deleting a rule affects only future requests. While a request moves through its chain, the Leave Requests list shows its progress, such as *1 / 3 Approved*.

## **See also**

- [Set up leave types and carry forward](/hr/functional/v2.0/leave/guides/set-up-leave-types-and-carry-forward)
- [Assign leave to employees](/hr/functional/v2.0/leave/guides/assign-leave-to-employees)
- [Why does a leave request count the weekend as leave days?](/hr/functional/v2.0/leave/help/why-does-a-leave-request-count-the-weekend-as-leave-days)
