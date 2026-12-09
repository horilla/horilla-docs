# Approval Process

Build automated review workflows that hold new or edited CRM records until the right people have approved them.

## Introduction

The Approval Process module lets administrators define automated workflows that run when CRM records are created or edited. Nominated approvers review the record before it moves forward. A workflow can chain several levels of approvers, restrict itself with conditions, and perform automatic actions depending on whether the record is approved or rejected.

Working a request that is already waiting — the jobs list, the history and the response — is covered in [Approval Jobs](/crm/functional/v1.0/myjobs/approval-jobs).

## Key Features and Functionalities

### 1. Approval Process Overview

**Purpose:** see and manage every approval process configured in the system.

- Go to **Settings → Process Builder → Approval Processes**.
- The page description is “Set up approval rules and routing for your records.”
- The list shows **Name**, **Module**, **Execute on**, **Is Active** and **Actions**. Execute on is **Create and Edit**, **Create only** or **Edit only**. Is Active is a switch. Actions are edit and delete. A user who cannot change approval processes sees the Is Active switch greyed out with a “Read-only” tooltip instead of working.
- A search function is available to locate a process in the list.
- When no approval process has been created yet, the page displays an empty-state message.

![Approval Processes list with Account Credit Approval, Lead Conversion Approval and Discount Approval](../assets/shots/guide-approval-list.png)

*Approval processes list.*

### 2. Creating a New Approval Process

**Purpose:** define a new workflow and the records it applies to.

1. Click **New** on the Approval Processes page.
2. Complete the form fields described below.
3. Click **Save**.

| Field | Description |
| --- | --- |
| Name | A descriptive label for the approval process. |
| Module | The record type the process applies to:  **Lead** ,  **Opportunity** ,  **Account**  or  **Contact** . |
| When a record is created | Trigger that fires when a new record of the selected module is created. |
| When a record is edited | Trigger that fires when an existing record is updated. |
| Is Active | Turns the process on or off without deleting it. |

::: tip Note
Both triggers can be enabled at the same time, so a single process can run on creation and on edit.
:::

![Form for creating a new approval process](../assets/shots/approval-process-n-single.png)

*New approval process form.*

### 3. Process Detail View

**Purpose:** open a process to manage its rules.

- Click a process name in the list to open its detail view.
- The top navbar carries the **Add Rule** and **Edit Process** buttons.
- If the process has no rules yet, the page displays an empty-state message.

![Approval process detail view with Add Rule and Edit Process buttons](../assets/shots/approval-process-n-detail.png)

*Approval process detail view.*

### 4. Adding Process Rules

**Purpose:** decide which records a process catches, who approves them, and what happens afterwards.

::: tip Note
Rules are evaluated in order and the first rule that matches is the one applied.
:::

#### Conditions

- Conditions are optional.
- Each condition row is built from a **Field**, an **Operator** and a **Value**.
- Condition rows are combined with **AND** or **OR**.
- Use **+ Add More** to add further condition rows.
- With no conditions set, the rule applies to every record that fires the trigger.

#### Approvers

- Each approver entry is given an **Order**, which sets its position in the approval chain.
- **Approver Type** can be **User**, **Role** or **Owner's Manager**.
- A rule needs at least one complete approver. The same user, the same role or two record owner steps are refused when the rule is saved, and the error shows in the form error summary.
- Fields on the process and rule forms have help icons that explain them. The rule summary and the process detail page show names, such as the field, option and template names, instead of ids.
- Adding a rule needs the add permission, editing it needs the change permission and deleting it needs the delete permission on approval processes. The edit and delete buttons show only to users who have them.

#### Approval Method

- **Sequential** – approvers are asked one at a time, in the configured order.
- **Parallel** – all approvers are notified at once. Choose whether **Anyone** may approve or **Everyone must approve**.

#### Approval Actions

Actions performed automatically when the record is approved: **Update Field**, **Assign Task**, **Send Mail** or **Send Notification**.

#### Rejection Actions

The same set of action types is available for rejections and is configured separately from the approval actions.

## Effect on Record Visibility

- Records that are pending approval or that have been rejected are hidden from the standard list views.
- They remain visible in the approvers' queue.
- Once fully approved, the record reappears in the list views and becomes editable again.

## Best Practices

- Give each process a descriptive name.
- Use conditions to limit which records trigger the process.
- Configure both approval and rejection actions.
- Test a new process on a staging environment before enabling it in production.
- Use **Is Active** to pause a process rather than deleting it.
- Review the [approval history](/crm/functional/v1.0/myjobs/approval-jobs#approval-history) to find bottlenecks in the chain.
