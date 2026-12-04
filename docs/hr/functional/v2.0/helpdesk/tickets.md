# **Tickets**

**Tickets** is where you raise a ticket, route it, claim it and work it until it is resolved. Open it from **Tickets → Tickets**.

**Tickets → Tickets** has three tabs, each with a count badge:

- **My Tickets**: tickets you own.

![My Tickets list with status buttons and inline status dropdowns](media/tickets-my-tickets.png)

*My Tickets: the tickets you own, with status and priority editable in the row.*

- **Suggested Tickets**: tickets routed to your department, job position, or you personally that nobody has been assigned to yet (yours to *claim*), plus any you are already assigned to.
- **All Tickets**: your reporting line's tickets, or every ticket if you hold `helpdesk.view_ticket`. Visible only to reporting managers and permission holders.

![All Tickets list](media/tickets-all-tickets.png)

*All Tickets: your reporting line's tickets, or every ticket with the view permission.*

## **The ticket list**

Above the list are a search box, a **list / kanban** switch, **Filter**, **Actions**, and **Create**. A row of status buttons (**New**, **In Progress**, **On Hold**, **Resolved**, **Canceled**) filters the list by status with one click, and rows are colour coded by status.

The page opens with an **Is open: True** filter chip already applied, so it shows only open tickets (New, In Progress, and On Hold). Resolved and Canceled tickets stay out of the lists until you click a status button for them, or clear the chip with its cross. **Save** keeps the current filters, and the red cross clears them. The tab badges (for example 1, 5, and 8) count tickets under that same filter.

The list columns are Ticket ID, Title, Owner, Type, Forward to, Assigned to, Status, Priority, Deadline, Tags, and Actions. Status and priority can be changed directly in the row. Clicking anywhere else on the row opens the ticket. The row actions are **archive**, **edit**, and **delete**.

- **Kanban view** shows the same tickets as cards, with one column per status (New, In Progress, On Hold, Resolved, Canceled), each with a count badge and a collapse arrow. A card shows the title with its ticket ID, the owner, and the priority stars, and has a menu.

![Ticket kanban view with one column per status](media/tickets-kanban.png)

*The kanban view groups the same tickets by status.*

- **Search** can be narrowed to Owner, Ticket Type, or Company.
- **Filter** offers Owner, Ticket Type, Assigned To, Tags, Department, a deadline range, a created-date range, and the Open, Overdue, and Unassigned toggles.
- **Group by** offers Owner, Ticket Type, Status, Priority, Tags, Assigner, and Company.
- **Select** a few rows to use **Actions**: Archive, Unarchive, or Delete in bulk. The selected rows can also be updated in bulk for ticket type, status, priority, assignees, and tags.
- **Archived** tickets leave the normal lists and the dashboard. They can be brought back with Unarchive.

## **Creating and routing a ticket**

The **Create Ticket** form asks for a **Title**, an **Owner**, a **Description**, a **Ticket Type**, a **Priority**, an **Assigning Type**, and **Forward To** (all required), plus an optional **Deadline**, **Tags**, and **Attachments**. The description is a rich-text editor with bold, underline, font, lists, a table, a link, an image, a full-screen toggle, and a code view. Priority starts at **Low**. The form has **Save** and **Save And Add Another** buttons. The routing choice is the **Assigning Type**: **Department** or **Job Position**, followed by the one to forward to.

![Create Ticket form](media/ticket-create.png)

*Raising a ticket and choosing who it is forwarded to.*

- **Owner**: by default the owner is you. Managers can raise a ticket on behalf of someone they manage.
- **Deadline** is shown only to reporting managers and users with `helpdesk.change_ticket`, and it cannot be a past date. When the field is shown it starts filled with today's date.
- **Attachments** can be added when creating a ticket. Many files can be added at once.
- **Tags** can be picked, and users who manage people or hold `base.add_tags` can create a new tag from the same field.
- Nobody is auto-assigned. The ticket becomes visible under that department or position's **Suggested Tickets**, for someone to claim.
- The ticket owner, any assignees, and the department's manager get an in-app notification, and an email goes out in the background.
- If the department has no **Department Manager** configured (see [Helpdesk Configuration](/hr/functional/v2.0/helpdesk/configuration)), the ticket is still created and still claimable. It just goes unnoticed until someone checks Suggested Tickets. If it has more than one manager, only the first one returned gets notified, even though any of them is equally authorized to act on it.

**Ticket Type and Assigning Type are independent.** *Ticket Type* categorizes what kind of request it is and supplies the ID prefix. *Assigning Type* controls who it is routed to.

There is no priority-based SLA auto-calculation. **Deadline** is a plain date you set yourself. Nothing derives it from priority or type, and nothing escalates, reassigns, or notifies anyone when it is missed. An open ticket just shows a clock icon (green if due later, amber if due today, red if overdue, with a tooltip like "Overdue by 3 days") and waits until a person acts on it.

## **The ticket page**

Clicking a ticket opens its detail page.

![Ticket page with details and the activity timeline](media/ticket-detail.png)

*A ticket's page, with one activity timeline for comments and tracked changes.*

- The left panel shows the ticket's title, a **Status** dropdown, and previous / next arrows. Under them are the **Ticket ID**, **Owner**, **Created** date, **Deadline** (a date you can change in place), **Priority** stars, **Last Activity**, and **Tags**. A **Responsibility** line shows how long is left until the deadline ("Due in 3 days", "Due Today", or "74 days overdue" in red), with **Forwarded to** and **Assigned to** below it. Each has a pencil button to change it, and Assigned to also has an eye button to see who is assigned. A **Documents** drop zone holds attachments. On the page the ID is written without the dash (HRC006), unlike the lists (HRC-006).
- The right side opens with the ticket's description, with the owner and date, and an **Edit** button. Below it, a single **activity timeline** lists comments and every tracked change to the ticket (status, priority, deadline, assignees, and so on) in time order, for example "Adam Admin updated Priority: High → Medium". A message box at the bottom ("Write your message here...") posts a comment, with buttons to attach a file and to insert a table.

- **Change Forwarded To** and **Change Assignees** let authorized people re-route or re-assign the ticket.
- Attachments can be viewed and deleted from the page.

## **Claiming a ticket**

From **Suggested Tickets** an employee can **claim** a ticket. Claiming assigns them immediately, with no approval step, and notifies both them and the ticket owner.

![Suggested Tickets tab with a Claim action](media/tickets-suggested.png)

*Suggested Tickets: unclaimed tickets routed to you, ready to claim.*

To assign someone else, use **Change Assignees** on the ticket. This is narrower than changing status: only a `helpdesk.change_ticket` holder or the department/job-position manager can do it. The ticket's own owner cannot reassign it themselves.

## **Status, priority, and deleting**

- **Status**: New, In Progress, On Hold, Resolved, Canceled. There is no enforced order, so any status can jump to any other. It can be changed by the ticket's owner, anyone in Assigned To, the department/job-position manager, or a `helpdesk.change_ticket` holder.
- **Priority** is a 3-star rating, changeable with a click directly from the list. After creation, only a `helpdesk.change_ticket` holder, an assignee, the owner's reporting manager, or the department manager can change it (or the deadline). Everyone else sees the stars read-only.
- **Bulk archive and unarchive** need `helpdesk.change_ticket`.
- **Deleting a single ticket only works while its status is still New.** Once it has moved to In Progress or beyond, the row-level delete is blocked ("The ticket is not in the 'New' status"). **Bulk delete has no such restriction** and removes tickets in any status. Worth knowing if you are used to the single-delete guard rail and reach for bulk-select instead. It needs `helpdesk.delete_ticket`.

## **Comments and attachments**

A ticket's page has a comment thread, and both comments and the ticket itself support file attachments. Comments can be edited and deleted. For safety, files with these extensions are rejected on upload: `.html`, `.htm`, `.js`, `.svg`, `.xml`, `.php`, `.py`, `.sh`, `.exe`.

**Commenting sends no notification at all**: not to the owner, not to the assignees, nobody. Creating a ticket, changing its status, deleting it, or reassigning it all do email and/or notify. If you are relying on a comment alone to flag someone, it will not reach them automatically.
