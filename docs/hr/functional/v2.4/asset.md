# **Assets**

The Asset module tracks company-owned equipment: what exists, how many units
of it there are, who holds each one, what it cost, when its warranty ends,
and the whole request → allocate → service → return lifecycle around it,
with a complete event history for every asset. It's found in the sidebar
under **Assets**, with five submenus: **Dashboard**, **Assets**, **Asset
Batches**, **Requests & Allocation**, and **Asset History**. One setting,
**Asset Rule**, lives under **Settings → Assets**.

Access is permission-based, but not uniformly. **Requests & Allocation has no
permission gate on its sidebar entry**, so every employee can open it to see
their own assets and raise requests. The other four submenus are gated (see
[Permissions, in short](/hr/functional/v2.4/asset#permissions-in-short)).

::: info About these pages
Written for Horilla 2.4.0. The screenshots come from a demo company, "Lakeside Works Inc.". Everything here was checked against the 2.4.0 code, and every Asset screen was also seen in the running demo. The Dashboard was captured with the period set to **This Year**. Asset Renewal and the Reassign pop-up were captured after one allocated asset's warranty date was moved to the next few weeks, because no allocated asset had a warranty ending within 30 days. On the demo, the **Asset Return** form opened from the Asset Allocation tab showed **Add Fine** and **Save** but no **Add Report** button. The text says Add Report is on this form, as read from the code, so it was not seen on the screen.
:::

## **What is new in 2.4.0**

If you used an older version, these are the changes you will notice first.

- **Lifecycle.** Every asset has a per-asset event history (also called the ledger) with summary tiles, event filters, a date range, a table and a timeline view, and unit-level detail.
- **Service requests.** A new **Service Request** tab, a **Request Service** button on **My Assets**, a status stepper with a notes log, **History**, and the rule of one open request per allocation.
- **Asset Rule and fines.** A new setting under **Settings → Assets**, and an **Add Fine** option on returns (it needs the Payroll module).
- **Asset reports.** Titled notes with files can be attached to an asset from the Update and Return forms.
- **Units.** The **Asset Items** pop-up lets you set each unit's serial number and status, and a unit can now be **Lost**.
- **Expired assets cannot be allocated.** The Assets list has an **Expired** status button and shows expired rows in red.
- **Assets list.** **Duplicate** for an asset or a category, **Create Category** in **Actions**, group by, and saved filters.
- **Asset Renewal** now opens from the **Actions** menu on the Asset Allocation tab and shows a **Days Left** column.
- **Asset Allocation tab.** A new column set, an allocation **Details** pop-up and a return request.
- **Asset Request form** details, with the buttons greyed out after a decision.
- **Asset History** is grouped by Asset, then Asset Item, with **Add level**, **Save** and a choice of fields on **Export**.
- **Employee profile.** A new **Asset** tab.
- **Notifications.** Who is told on request approval and rejection, and when a service request is raised, completed or rejected. A direct allocation sends none.
- **The Dashboard changed.** The cards are now Total Assets (with status chips), Pending Requests, **Service Requests** and Warranty Expiring Soon. There is no Total Value card. Only Pending Requests and Recent Allocations follow the date picker, and every chart is a current-state snapshot.
- **Tabs.** Requests & Allocation now has four tabs, with **Service Request** added, and **My Assets** has a **Request Service** button in place of a Return action per row.
- **Returns.** A **Lost** return marks the unit Lost. A minor or major damage return lowers the asset's quantity (or makes a single-unit asset Not Available) without relabelling the unit.

## **How the module is laid out**

Open **Assets** in the sidebar. The submenus are:

| Submenu | What it is for | Who sees it |
|---|---|---|
| Dashboard | Inventory figures and charts | `asset.view_assetcategory` |
| Assets | The asset list, creating assets, Lifecycle, import and export | `asset.view_assetcategory` and `asset.view_asset` |
| Asset Batches | Batch numbers that group assets | `asset.view_assetlot` |
| Requests & Allocation | Your assets, requests, service requests, allocations and returns | Everyone (the Asset Allocation tab needs `asset.view_assetassignment`) |
| Asset History | Every allocation ever made | `asset.view_assetassignment` |

**Asset Rule** is not in this sidebar. It is under **Settings → Assets**.

A few words are used all through the module:

- **Asset** is a model of equipment, such as a laptop model, with one or more units.
- **Asset item** (or unit) is one physical piece, with its own serial number and status.
- **Batch** is a label for assets bought together.
- **Allocation** is an asset item handed to an employee, until it is returned.

## **Pages in this chapter**

| Page | Where | What it is for |
|---|---|---|
| [Asset Dashboard](/hr/functional/v2.4/asset/dashboard) | **Assets → Dashboard** | Inventory figures, status and age charts, expiring warranties |
| [Assets](/hr/functional/v2.4/asset/assets) | **Assets → Assets** | The asset list, creating assets, units, reports and the Lifecycle |
| [Asset Batches](/hr/functional/v2.4/asset/batches) | **Assets → Asset Batches** | Batch numbers that group assets bought together |
| [Requests & Allocation](/hr/functional/v2.4/asset/requests-allocation) | **Assets → Requests & Allocation** | Asset requests, service requests, allocating and returning assets |
| [Asset Renewal](/hr/functional/v2.4/asset/renewal) | **Assets → Requests & Allocation → Actions → Asset Renewal** | Allocations whose warranty is ending, and Reassign |
| [Asset History](/hr/functional/v2.4/asset/history) | **Assets → Asset History** | Every allocation ever made, returned or not |
| [Asset Rule](/hr/functional/v2.4/asset/rule) | **Settings → Assets → Asset Rule** | Whether a return can add a fine |

## **Permissions, in short**

- **Dashboard and the Assets list**: `asset.view_assetcategory` (the Assets
  list itself also needs `asset.view_asset`).
- **Create, edit, delete assets**: `asset.add_asset`, `asset.change_asset`,
  `asset.delete_asset`. Deleting is further limited to assets that were never
  allocated. **Categories** use `asset.add_assetcategory`,
  `change_assetcategory`, and `delete_assetcategory`.
- **Asset Batches**: `asset.view_assetlot` to see them, plus `add_`,
  `change_`, and `delete_assetlot` to manage them.
- **Lifecycle**: `asset.view_asset`.
- **Requests & Allocation**: no gate. Everyone sees their own assets and
  requests, and managers also see their reporting line's.
- **Raise a request for someone else**: `asset.add_assetrequest`.
- **Approve or reject a request**: `asset.add_assetassignment`. **Allocate
  directly**: see the Asset Allocation tab (`asset.view_assetassignment`) and
  `asset.add_asset` to save.
- **Record a return, change a service request, add notes, use Asset Renewal
  and Reassign**: `asset.change_assetassignment`.
- **See the Asset Allocation tab and Asset History**:
  `asset.view_assetassignment`.
- **Import**: `asset.add_asset`. **Export**: export access on the model.
- **Asset Rule**: `asset.view_assetgeneralsetting` to see it,
  `asset.change_assetgeneralsetting` to change it.
