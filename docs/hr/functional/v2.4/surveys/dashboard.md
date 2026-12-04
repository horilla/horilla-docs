# **Survey Dashboard**

The **Survey Dashboard** shows how many surveys are open, how many people were invited and how many have answered.

![Survey Dashboard with four cards, two charts and the recent surveys list](media/survey-dashboard.png)

*The Survey Dashboard.*

**Surveys → Dashboard** (needs `surveys.view_survey`). It shows company-wide
figures; there is no date picker, and it is not narrowed to your own surveys.

## **Cards**

- **Open surveys**: surveys whose status is **Open**. Click to open the Surveys
  list filtered to Open.
- **Invited (open surveys)**: invitations belonging to open surveys, one per
  employee per survey. Click opens the same filtered list.
- **Answered**: submitted invitations across **all** surveys, all time. Click
  opens the Surveys list showing only surveys that have at least one answer.
- **Response rate**: all-time answered divided by all-time invited. It isn't
  clickable. Hover over it to see the formula with the real numbers.

Note that **Answered** and **Response rate** are all-time, while **Open
surveys** and **Invited** only count open surveys, so the cards don't divide
into each other.

## **Charts and list**

- **Responses in the last 30 days**: submitted responses per day. Drafts are
  not counted.
- **By department (open surveys)**: for the open surveys' invitations, a bar per
  department split into **Answered** and **Pending**. Employees without a
  department are grouped as "No department".
- **Recent surveys**: the eight newest surveys with their status and
  answered / invited. Click one to open it.

---
