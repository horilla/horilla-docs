# **Asset Dashboard**

The **Asset Dashboard** summarises the asset inventory: how many assets there are, in what state, what is waiting for approval and what is about to expire.

![Asset Dashboard](media/asset-dashboard.png)

*The full Asset Dashboard.*

**Assets → Dashboard**, visible to anyone holding `asset.view_assetcategory`.
At the top are period buttons (**Today**, **This Week**, **Last Week**, **This
Month**, **Last Month**, **This Year**), a From / To date picker, a
**Customize** button, and a refresh indicator with an auto-refresh toggle.
**Customize** opens a panel to choose which chart cards are shown; the choice
is saved in your browser only.

Most of this page is a **current-state snapshot**, and only two things follow
the date picker, so it is easy to misread one as the other:

- **Follow the picker:** **Pending Requests** (requests raised in the range
  that are still waiting for approval) and **Recent Allocations** (assets
  allocated in the range).
- **Never follow the picker:** everything else, namely **Total Assets**,
  **Service Requests**, **Warranty Expiring Soon**, and every chart.

## **KPI cards**

- **Total Assets**: the size of the whole inventory, with a chip for each
  status (for example "188 In Use", "7 Available", "0 Not Available").
- **Pending Requests**: asset requests in the **Requested** status raised in
  the selected period ("Awaiting Approval").
- **Service Requests**: every service request still in the **Requested**
  status, whatever the period.
- **Warranty Expiring Soon**: assets whose warranty ends in the next 30 days.
  Clicking it opens the Assets list with an **Expiry date** filter already
  applied for that 30-day window, for example "30 Nov 2026 – 30 Dec 2026".

## **Charts and panels**

- **Asset Status**: a donut of all assets by status (In Use, Available, Not
  Available), with the total in the middle.
- **Request Status**: a donut of **all** asset requests by status (Requested,
  Approved, Rejected).
- **Assets by Category**: bars showing the share of in-use, available, and
  not-available assets in each category.
- **Value by Category**: total purchase cost per category, across every asset
  (not only those bought in the picker range).
- **Assets by Department**: assets currently held, by the holder's
  department. It counts only holders who are active employees.
- **Asset Age**: the fleet by age band (under 1 year, 1–2, 2–3, 3–5, and 5+
  years).
- **Expiring Soon**: the assets behind the warranty card, soonest first, over
  a fixed 30-day window.
- **Recent Allocations**: assets allocated in the selected period, with the
  date range shown under the title.
