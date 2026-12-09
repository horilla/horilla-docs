# Review Process

Set up field-level approval workflows that keep matching records out of the list view until an approver has signed off on the required fields.

## Overview

A Review Process defines a field-level approval workflow for the records of a module. Records that match the configured criteria are held back from the module's list view until the assigned approver has approved the fields under review.

Working a record that is already waiting — the jobs list and the field review — is covered in [Review Jobs](/crm/functional/v1.0/myjobs/review-jobs).

## Navigation

Go to **Settings → Process Builder → Review Processes**.

![Review Processes list with Title, Module, Execute on, Is Active and edit and delete actions](../assets/shots/guide-review-list.png)

*Review Processes in Settings.*

## Review Process List

The list shows every review process with its **Title**, **Module** and **Is Active** status, along with **Edit** and **Delete** actions. A user who cannot change review processes sees the Is Active switch greyed out with a “Read-only” tooltip instead of working.

## Create Review Process

Click **New** to open the creation form.

![Form for creating a new review process](../assets/shots/review-process-n-single.png)

*New review process form.*

### Fields

| Field | Description |
| --- | --- |
| Title | The name of the review process. |
| Module | The module the process applies to, for example Lead. |
| Fields to Review | The fields that require approval, for example Email and Contact Number. |
| Entry Criteria (optional) | Conditions deciding which records enter the process. Left empty, the process applies to every record in the module. |
| Notify on Resubmission | Notifies the approver when the record owner resubmits the record. |
| Notify on Approval | Notifies the record owner when the record is approved. |
| Notify on Rejection | Notifies the record owner when the record is rejected. |
| Is Active | Enables or disables the process. |

## Process Detail View

- Click the process title to open its detail view.
- The detail view shows the **Entry Criteria**, the notification settings and the **Fields to Review**, with the review rules listed below them.
- Available actions: **Add Rule** and **Edit Process**.

## Review Rules

Rules assign approvers to the records inside a process. A single process can hold several rules. To create one, click **Add Rule** in the detail view.

### Fields

| Field | Description |
| --- | --- |
| Approver Type | Choose  **User**  or  **Role** , depending on who should approve. |
| Condition (optional) | Defines which records the rule covers. Left empty, the rule applies to every record entering the process. Add further conditions with  **+ Add More** . |

## Expected Behaviour

- Users can create review processes and link them to a module.
- Entry criteria determine which records enter the process; with no criteria, all records are included.
- A process can have multiple rules, each with its own conditions and approvers.
- Review rules follow the permissions of the review process: adding a rule needs add, editing needs change and deleting needs delete. On the process detail page the edit and delete buttons show only to users who have the matching permission.
- Matching records appear in the assigned approver's [Review Jobs](/crm/functional/v1.0/myjobs/review-jobs) queue.
- Approvers review each configured field separately and approve or reject it, with an optional comment.
- Rejected records stay hidden from the list view until they are resubmitted and approved.
- A record appears in the list view only once all required fields are approved.
- Notifications follow the toggle settings configured on the review process.
