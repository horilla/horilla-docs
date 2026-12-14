# Approval Jobs

Work the approval requests waiting on you, see what has already been decided, and send a response.

## Overview

Go to **My Jobs → Approval Jobs**. The page title is **My Approval Jobs**. It has two tabs: **Approval Jobs** for requests still waiting, and **Approval History** for requests that are already decided.

The requests waiting for your decision also appear in a **Pending Approvals** table on **My Dashboard** on the Home page, with the same **Respond** action. It lists only your own approvals, newest first, even for an administrator who can see every pending approval here, and is left out when nothing is waiting. The record column is labelled **Record**, and opens the record in My Jobs.

Creating a process, opening its detail and adding rules are set up under [Settings → Process Builder → Approval Process](/crm/functional/v1.0/settings/approval-process).

## Approval Jobs

The **Approval Jobs** tab lists the pending requests where you are an approver. A user with the view or change permission on Approval Instance sees every pending request and can open it, but **Respond** is offered only to the pending approvers.

| Column | Contents |
| --- | --- |
| Rule | The approval rule that caught the record. Click it to open the request. |
| Record | The record waiting for a decision. |
| Status | Pending while the request is still open. |
| Created At | When the request was created. |
| Actions | **Respond**  opens Respond to Approval. |

![My Approval Jobs with Approval Jobs and Approval History tabs, and pending requests](../assets/shots/guide-approval-jobs.png)

*Approval Jobs. Pending requests for the signed-in approver.*

## Approval History

Open the **Approval History** tab on the same page. It lists requests that are no longer pending: approved or rejected. Columns are **Rule**, **Record**, **Status**, **requested by** and **Updated At**.

![Approval History tab with approved and rejected requests](../assets/shots/guide-approval-history.png)

*Approval History. Decided requests, with who requested each one.*

Click a row to open its timeline: the approvers, the time of each decision and any notes. On a rejected record, the person who requested it can click **Resubmit** to start the process again from the first step. A superuser can resubmit as well.

## Respond to Approval

On a pending job, click **Respond**. The form title is **Respond to Approval**.

![Respond to Approval form with Decision set to Approve and a response note](../assets/shots/guide-approval-respond.png)

*Respond to Approval. Choose Approve, Reject or Delegate, then add a note.*

| Field | Description |
| --- | --- |
| Decision | **Approve** ,  **Reject**  or  **Delegate** . |
| Delegate To | Shown when Decision is Delegate. The user who should take the request. |
| Response Note (Optional) | Comment for the decision. Placeholder: Add comments for your decision. |

Click **Submit Response** to send it.
