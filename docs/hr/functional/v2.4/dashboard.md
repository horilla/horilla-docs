# **Dashboard**

The first item in the sidebar is **Dashboard**, and it is the page you land on after you sign in. What you see depends on who you are. Managers, HR and administrators get an **analytics dashboard** with company numbers and charts. Everyone else is sent to **My Dashboard**, a personal page with their own attendance, leave requests and goals.

::: info About these pages
Written for Horilla 2.4.0. The screenshots come from a demo company, "Lakeside Works Inc.", with 35 employees. We signed in as administrators, a reporting manager, an HR user and plain employees to see each view. Some statements were first tested on an earlier test copy with 173 employees, and the text says so where it matters. Where something was read from the product code and not run, the text says so too. The demo holds ordinary sample data, so some cards look quiet: nobody had checked in on the day of the screenshots, so Checked In Today reads 0. We show what was really on the screen.
:::

## **What is new in 2.4.0**

If you used an older version, these are the changes you will notice first.

- **A new set of charts.** The older charts (Attendance Overview by overtime, Attendance Trend, Leave Coverage, Employee Status and Payroll Summary) are gone. The page now has ten charts, listed in [The charts](/hr/functional/v2.4/dashboard/charts).
- **New KPI cards:** Total Employees, Checked In Today, Not Checked In Today and On Leave. The old Open Recruitments card is gone.
- **Period buttons** (Today, This Week, Last Week, This Month, Last Month, This Year) and a custom date range sit at the top of the page.
- **A setup checklist** for new installations.
- **Three side panels:** Announcements, Birthdays & Anniversaries and Pending Approvals.
- **Switch buttons.** **My Dashboard** on the main dashboard and **Admin Dashboard** on My Dashboard take you from one to the other.
- **My Dashboard was rebuilt.** It now has four cards, a monthly attendance calendar and its own side panels. Its month picker is no longer hidden.

## **Which dashboard you see**

Horilla picks one of four views for you each time you open Dashboard. The first rule that matches wins.

| You are | You get |
|---|---|
| A superuser or staff user | The analytics dashboard, with every chart your permissions allow |
| Someone with the *view employee*, *view leave request* and *view recruitment* permissions | The same view as a superuser |
| Someone with *view employee* and *view leave request* (HR) | The analytics dashboard. The recruitment charts need *view recruitment* as well |
| A reporting manager (anyone's manager) | The analytics dashboard, with your team's numbers in the cards |
| Everyone else | My Dashboard |

A person who only has the recruitment permission lands on My Dashboard. Recruitment access on its own does not open the analytics page.

If you land on the wrong one, use the switch button at the top right. If you are sent to My Dashboard and open `/dashboard/` yourself, Horilla sends you back to My Dashboard; the only way in is to add `?view=analytics` to the address (read from the product code; we did not run it). Staff and superusers can preview another view by adding `?home_role=manager`, `hr` or `leadership` to the address (read from the product code; we did not run it).

## **Pages in this chapter**

| Page | Where | What it is for |
|---|---|---|
| [Main Dashboard](/hr/functional/v2.4/dashboard/main-dashboard) | **Dashboard** | Header, setup checklist, period buttons and the four KPI cards |
| [Charts](/hr/functional/v2.4/dashboard/charts) | **Dashboard** | Every chart, what it counts and what it needs |
| [Side Panels](/hr/functional/v2.4/dashboard/side-panels) | **Dashboard** | Announcements, Birthdays & Anniversaries and Pending Approvals |
| [Customize Your Dashboard](/hr/functional/v2.4/dashboard/customize) | **Dashboard → Customize** | Show, hide and reorder charts |
| [Manager and HR Views](/hr/functional/v2.4/dashboard/manager-hr-view) | **Dashboard** | What a reporting manager and an HR user see |
| [My Dashboard](/hr/functional/v2.4/dashboard/my-dashboard) | **Dashboard → My Dashboard** | The personal page for every employee |
| [Frequently Asked Questions](/hr/functional/v2.4/dashboard/faq) | | Short answers to common dashboard questions |

## **Who can do what**

| Action | Needs |
|---|---|
| Open the analytics dashboard | Superuser or staff; or *view employee* with *view leave request*; or being a reporting manager |
| Open My Dashboard | A user account linked to an employee record |
| See the setup checklist | Superuser, staff, or permission to add a department or company |
| See the leave charts | *View leave request* |
| See Hire vs Turnover | *View employee* |
| See the recruitment charts | *View recruitment* |
| See Attendance Daily Overview | *View attendance*, or being a reporting manager |
| See the ticket charts | *View ticket* |
| See Pending Approvals | Any approval permission, or being a reporting manager |
| Add an announcement from the panel | *Add announcement* |
| Customize the layout | Anyone who can open the analytics dashboard |

There is no separate permission for the dashboard itself. What you see is decided by your role and the permissions you hold.
