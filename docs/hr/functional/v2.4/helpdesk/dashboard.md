# **Helpdesk Dashboard**

The **Helpdesk Dashboard** shows four ticket cards, a set of charts and a panel of recent tickets. Open it from **Tickets → Dashboard**.

**Tickets → Dashboard** is visible to anyone holding `helpdesk.view_ticket`. It opens on the current month and shows four KPI cards, a set of charts, and a side panel.

![Tickets Dashboard with four cards, charts and the Recent Tickets panel](media/helpdesk-dashboard.png)

*The Tickets Dashboard.*

## **Date range and refresh**

- A row of period buttons (**Today**, **This Week**, **Last Week**, **This Month**, **Last Month**, **This Year**) and a From / To date picker scope the page. The default is the current month.
- The page refreshes itself every 5 minutes. The "3m ago" indicator next to the title shows the last refresh, and its toggle turns auto-refresh on or off. The choice is remembered in your browser.
- **Customize** opens a side panel where you choose which chart cards are shown. The choice is saved in your browser only, and a Reset button restores all cards.

## **KPI cards**

- **Open Tickets**: tickets in New, In Progress, or On Hold, with a breakdown chip for each status.
- **Resolution Rate**: tickets resolved in the period divided by tickets created in the period. Hovering shows the exact numbers. It is a period figure, not an all-time one.
- **Overdue**: tickets past their deadline that are still open (New, In Progress, or On Hold).
- **Unassigned**: New or In Progress tickets that nobody is assigned to yet ("Awaiting Assignment").

## **Charts and panels**

- **Ticket Status**: a donut of all tickets in the period by status. Click a legend entry to hide a status.
- **Priority Breakdown**: open tickets by priority (High, Medium, Low).
- **Tickets by Type**: tickets by ticket type.
- **Tickets by Department**: open tickets by the department of the person who raised them.
- **Ticket Trend**: tickets created versus resolved over the 6 months up to the end of the period.
- **Recent Tickets**: the newest tickets in the period, with status, ID, owner and date. **View all** opens the ticket list.

Things worth knowing:

- **Overdue** is current-state. The date picker does not change it. Most other numbers follow the picker and are based on tickets *created* in the range.
- **Resolved**, Resolution Rate, and the trend depend on a ticket's resolved date. That date is stamped when the status is changed to Resolved from the list dropdown or the ticket detail page.
- Tickets whose owner has been deactivated, and archived tickets, are left out of the dashboard.
