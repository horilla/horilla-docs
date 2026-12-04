# **Tickets (Helpdesk)**

The Tickets module (called Helpdesk in earlier versions) runs an internal ticketing system. Employees raise tickets, the tickets get routed to a department, job position, or a specific person, and they are resolved with comments and attachments along the way. It is found in the sidebar under **Tickets**, with three submenus: **Dashboard**, **Tickets**, and **Configuration**.

Unlike most other modules, **Tickets have no permission gate on the sidebar entry itself**. Every logged-in employee can open them, and what each person sees once inside is scoped by ownership, assignment, and management instead. The **Dashboard** and **Configuration** entries are gated by permission.

::: info About these pages
Written for Horilla 2.4.0. The screenshots come from a demo workspace for the demo company "Lakeside Works Inc.". The admin screens were captured signed in as an HR administrator. **My Tickets** was captured signed in as an ordinary employee with two tickets, because the administrator owns none. The dashboard was captured with the period set to **This Year**, so Resolution Rate and the Ticket Trend line have data. Everything was checked against the 2.4.0 product code. The dashboard and lists, the Create Ticket form, the ticket page, the kanban view and the Department Managers tab were also checked on screen. The row action buttons, and what happens when you create, claim, archive or delete a ticket, were read from the product code and not run.
:::

## **What is new in 2.4.0**

If you used an older version, these are the changes you will notice first. In the sidebar the module is now called **Tickets**.

- **A rebuilt dashboard.** It has four cards (**Open Tickets**, **Resolution Rate**, **Overdue**, **Unassigned**), period buttons, a date picker, auto-refresh, **Customize** and a **Recent Tickets** panel. The older Avg Resolution card, SLA Compliance, Assignee Workload and Overdue Tickets panel are gone. See [Helpdesk Dashboard](/hr/functional/v2.0/helpdesk/dashboard).
- **A Suggested Tickets tab** with unclaimed tickets routed to your department or position. Claiming assigns the ticket straight away, with no approval step.
- **A kanban view, status buttons, filters, group by and bulk actions**, including archive and unarchive. The list opens with an **Is open: True** filter, so Resolved and Canceled tickets are hidden until you ask for them.
- **Routing.** A ticket is forwarded to a department or a job position with **Assigning Type** and **Forward To**, and the owner, assignees and department manager are notified.
- **A new ticket page** with a deadline countdown, an editable status, priority, tags and one activity timeline for comments and changes.
- **A Ticket Tags tab** in Configuration, and a rule that a department manager must belong to the department.
- **There is no SLA.** The deadline is a plain date you set yourself. Nothing is derived from priority or type, and nothing escalates when a deadline is missed.
- **FAQs are no longer part of this module.** They moved to the Employee module.

## **How the module is laid out**

The sidebar entry is **Tickets**, with three submenus.

1. **Ticket types** (for example *IT Service Desk* or *Benefits and Payroll*) are defined in [Configuration](/hr/functional/v2.0/helpdesk/configuration), each with an ID prefix such as *ITS* or *BEN*.
2. A [ticket](/hr/functional/v2.0/helpdesk/tickets) has an owner, a type, a priority, a deadline and a status, and is forwarded to a department or a job position.
3. Tickets move through the statuses **New, In Progress, On Hold, Resolved** and **Canceled**, in any order.
4. The [dashboard](/hr/functional/v2.0/helpdesk/dashboard) reports open, overdue and unassigned tickets and the resolution rate.

## **Pages in this chapter**

| Page | Where | What it is for |
|---|---|---|
| [Helpdesk Dashboard](/hr/functional/v2.0/helpdesk/dashboard) | **Tickets → Dashboard** | Ticket volumes, resolution rate, overdue and unassigned tickets |
| [Tickets](/hr/functional/v2.0/helpdesk/tickets) | **Tickets → Tickets** | Create, route, claim and work tickets |
| [Helpdesk Configuration](/hr/functional/v2.0/helpdesk/configuration) | **Tickets → Configuration** | Department managers, ticket types and tags |

## **Who can do what**

- **Viewing Tickets at all**: no gate, every employee gets in.
- **Opening one ticket**: its owner or creator, an assignee, the owner's reporting manager, or a holder of the relevant permission.
- **Seeing the All Tickets tab**: being a reporting manager, or holding `helpdesk.view_ticket`.
- **Dashboard**: `helpdesk.view_ticket`.
- **Changing a ticket's status**: its owner, anyone assigned to it, the relevant department/job-position manager, or `helpdesk.change_ticket`.
- **Reassigning a ticket** (Change Assignees): narrower, a `helpdesk.change_ticket` holder or the department/job-position manager only.
- **Bulk archive and unarchive**: `helpdesk.change_ticket`.
- **Deleting a ticket**: `helpdesk.delete_ticket`, plus (for the single-ticket action only) the status-must-be-New restriction above.
- **Configuration** (any of its three tabs): any of `helpdesk.view_departmentmanager`, `helpdesk.view_tickettype`, or `base.view_tags`, with the `add_*` / `change_*` / `delete_*` permission to edit.

Permissions are assigned in the Roles / Permissions settings, where this app is listed as **Ticket**.
