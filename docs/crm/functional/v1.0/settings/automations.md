# Workflow Rules

Run an action when a record meets the conditions on a workflow rule.

## Overview

Go to **Settings → Automations → Workflow Rules**. The page description is “Automate actions when records meet the conditions you set.” **New** opens the create form.

Each row shows **Rule Name**, **Module**, **Description**, **Execute on**, an **Is Active** switch, and edit and delete actions. A rule evaluates its conditions on a record and carries out the actions configured on the rule.

![Workflow Rules list with Rule Name, Module, Description, Execute on and Is Active](../assets/shots/guide-workflow.png)

*Workflow Rules.*

## Rule Detail

Click a **Rule Name** in the list. The page title is the rule name, with a back arrow to the list and a pencil that opens the rule form.

**Entry Criteria** lists each condition. **High Priority Account Task** uses “Customer Priority Equals High”.

**Immediate Actions** run as soon as the rule matches. This rule has **Assign Task** and **Notification**. Each action has edit and delete. **Add** opens a new action. Actions and time triggers follow the rule's permissions: adding needs add, editing needs change and deleting needs delete, and the buttons show only to users who have them. An action must have what it needs to run (for example a field and value for an update, a title for a task, a template and recipient for an email), and each error shows under its field. Labels carry a help icon.

**Time Trigger Actions** run after a delay. The clock button opens **Execution History**. With none saved, the section shows “No time triggers added yet. Use the Add button to schedule actions after a delay.”

![High Priority Account Task detail with Entry Criteria, Assign Task, Notification, and an empty Time Trigger Actions section](../assets/shots/guide-workflow-detail.png)

*The High Priority Account Task detail page.*

## Expected Behaviour

- Turning **Is Active** off stops that rule from running.
- The rule name opens the detail page. Edit opens the rule form. Delete removes the rule after confirmation.
- A rule the user cannot view is absent from the list.
