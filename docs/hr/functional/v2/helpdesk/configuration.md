# **Helpdesk Configuration**

**Configuration** holds the lists the module relies on: department managers, ticket types and ticket tags. Open it from **Tickets → Configuration**.

**Tickets → Configuration** is visible to anyone holding any of `helpdesk.view_departmentmanager`, `helpdesk.view_tickettype`, or `base.view_tags`. It has three tabs, each with a count badge, a search box, and a **Create** button: **Department Managers**, **Ticket Types**, and **Ticket Tags**. Every record in them can be edited and deleted by users with the matching permission.

Each tab opens with a heading and a one-line description (for example "Department managers: Assign managers responsible for helpdesk tickets per department."). A tab with no records shows "No records available at the moment", which is how Department Managers looks until the first manager is added.

- **Department Managers** is what makes department-routed tickets actually go somewhere: pick an employee and the department they manage tickets for. **The employee you pick must belong to that department themselves.** You cannot put an HR person in charge of IT's tickets, for instance. The same person cannot be added to a department twice, and a department can have several managers. Until a manager is added, the tab shows "No records available at the moment".

![Department Managers tab](media/helpdesk-department-managers.png)

*Department Managers: who is responsible for each department's tickets.*

- **Ticket Types** are what a ticket's own Type field points to. Each has a title, a kind (Suggestion, Complaint, Service Request, Meeting Request, Anonymous Complaint, or Others), and a short **Prefix** of up to 3 characters. The prefix becomes the human-readable ticket code used throughout the app, for example `PAY-031`.

![Ticket Types tab with Title, Type and Prefix](media/helpdesk-ticket-types.png)

*Ticket Types, with the prefix that builds each ticket's ID.*

- **Ticket Tags** are the shared tag pool, shown as coloured labels on tickets.

![Ticket Tags tab with a colour dot per tag](media/helpdesk-ticket-tags.png)

*Ticket Tags, each with its colour.*
