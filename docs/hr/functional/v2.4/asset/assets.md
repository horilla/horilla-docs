# **Assets**

The asset list shows every asset, grouped by category. Each asset can hold several physical units, and each one has a full Lifecycle.

![Assets list grouped by category](media/assets-list.png)

*Every asset, grouped by category. Click a status button to filter with one click.*

**Assets → Assets** (the page is titled "Asset") lists every asset, grouped
by **Category** by default. Above the list are a search box, **Filter**,
**Actions**, and **Create**.

- **Search** can be narrowed to **Name** or **Category**.
- **Group by** starts at Category. **Add level** nests more levels (Status,
  Batch Number), and **Expand All** and **Collapse All** open or close every
  group. Each group header shows how many assets it holds and pages on its own.
- The filter chips under the toolbar show what is applied. **Save** keeps the
  current filter and grouping, and the cross clears them.
- The four status buttons (**Available**, **In Use**, **Not Available**,
  **Expired**) filter with one click, and rows carry the same colours:
  yellow, blue, grey, and red for Expired (the warranty date has passed).
- **Select** picks rows for bulk actions and shows how many can be selected.

The columns are Asset Name, Category, Status, Serial No., Batch No, and
Actions. The row actions are **Lifecycle**, **Duplicate**, **Update**, and
**Delete**. **Actions** holds **Create Category** (needs
`asset.add_assetcategory`), **Import**, and **Export**.

The filter chips can also hold an **Expiry date** range, which is what the
Dashboard's Warranty Expiring Soon card sets when you click it. The list then
shows only the assets whose warranty ends in that window, still grouped by
category, and the red cross clears the filter.

**Create Category** opens an **Asset Category Creation** form with a **Name**
and a **Description**, both required, and **Save** and **Save And Add
Another** buttons.

## **Creating an asset**

![Create Asset form](media/asset-create-form.png)

*Creating an asset. New categories and batches can be created from the same form.*

Users with `asset.add_asset` click **Create**. The form asks for **Asset
Name**, **Description**, a unique **Serial No.**, **Purchase Date** and
**Cost**, a required **Category**, an optional **Batch No**, **Quantity**
(default 1), a **Warranty Expiry Date**, and **Notify Before (days)**. The form is titled **Asset Creation** and also has a **Status** field.

## **One record can mean many physical units**

An asset is a **model with units**. Saving an asset creates one lightweight
**asset item** per unit, each with its own serial number and status
(Available, In Use, Damaged, or Lost). With quantity 1 the unit shares the
asset's serial number. With a bigger quantity the units are numbered from the
base serial: `SN`, `SN-2`, `SN-3`, and so on.

- Raising the quantity adds units. **Lowering the quantity never removes
  any**; removing units is a manual step.
- The asset's own **Status** is worked out from its units: **Available** if
  any unit is available, otherwise **In Use** if any is in use, otherwise
  **Not Available**. For a multi-unit asset the row also shows how many are
  free, for example **"Available · 6/10"**. You cannot change the status of an
  asset that is currently allocated.

![Asset Items pop-up](media/asset-items.png)

*The Asset Items pop-up: rename each unit's serial number and fix its status in one table.*

For an asset with several units, click its row to open its details pop-up,
where **View Items** (next to **Lifecycle**, **Duplicate**, **Edit** and
**Delete**) opens an **Asset Items** pop-up where each unit's serial number can be renamed and its status changed
(for example to **Damaged** or **Lost**, or back to **Available** once
repaired). A unit that is **In Use** shows its status as plain text and
cannot be changed; it has to come back through a return first.

**Duplicate** copies an asset (or a whole category) as the starting point for
a new one.

## **Asset reports**

**Add Report** attaches a titled note with files to an asset, such as an
inspection note, a damage photo, or a service sheet. It is available in two
places: the bottom of the asset's **Update** form (greyed out until the asset
has been allocated at least once), and on the **Asset Return** form, so
whoever records a return can attach a condition report in the same step. From
the Update form anyone who can edit assets can add one; from elsewhere only
the employee currently holding the asset or a user with `asset.change_asset`
can. Reports show on the asset's detail pop-up, with a link to each file, and
as **Report** events in its lifecycle.

## **Lifecycle**

![Asset Lifecycle pop-up for a single-unit asset](media/asset-lifecycle.png)

*The Lifecycle of a single-unit asset.*

**Lifecycle** (also called the ledger, needs `asset.view_asset`) opens from the
row action as a pop-up titled **Asset Lifecycle**, with the asset's name,
serial number, and category under the title. It shows every event in the
asset's life in order, with who held it and what state it was in after each:

- **Purchased** and **Registered**. Registered is dated when the asset was
  added to the system, not when it was bought.
- **Allocated** and **Returned**.
- **Movement**: the asset was reassigned out of, or in to, an allocation. These
  show as **Reassigned Out** ("To &lt;replacement asset>") and **Reassigned In**
  ("From &lt;original asset>"), counted under the Movement chip.
- **Service**: a service request was raised (Service Requested), taken in hand
  (Service In Progress), or had a note added (Service Note Added), and when it
  was completed or rejected.
- **Report** and **Warranty**.

How the page is laid out:

- Four summary tiles: **Status Now** (an asset with an open service request
  reads **Under Service**), **Held By**, **Times Allocated**, and **Service
  Requests** with how many are still open, for example "1 (1 Open)".
- The table has the columns Date, Event, Details, Employee, By, **Held By
  After**, and **Status After** (In Use, Available, Under Service, Damaged, or
  Lost). Returns also show the condition recorded at return. Rows load 20 at a
  time as you scroll, with a count such as "8 Events In Total" under the table.
- **Filter chips** per kind of event with a count on each, a From / To date
  range, and a **Newest First** / oldest-first order.
- A **Table / Timeline** switch. The timeline draws one unit's story, so it is
  offered for single-unit assets, or once you pick one unit from the **Unit**
  dropdown. The **Timeline** view lays the events out as cards on a vertical
  line, newest first. Each card shows the event, its details (for example a
  service note), the employee, "By" the person who did it, a status tag, and the
  date. The most recent event that has happened carries a green **LATEST**
  badge, and an event still in the future (such as **Warranty Expires**) sits
  at the top, greyed out. The event filter chips are hidden in this view.
- Events dated in the future, such as a warranty that has not ended yet, are
  greyed out as upcoming.

![Asset Lifecycle pop-up for a multi-unit asset](media/asset-lifecycle-units.png)

*A multi-unit asset adds unit tiles, a Unit column and a Unit dropdown.*

With several units, a row of coloured tiles shows **Total Units** and how many
are **In Use**, **Available**, **Damaged**, and **Lost**, and **Status Now**
also shows how many units are held ("Available 1/10 Held"). The table gains a
**Unit** column, and each unit's creation shows as a **Unit Added** event
counted under the Registered chip, so a 10-unit asset reads "Registered 11".

## **Deleting**

- **An asset can be deleted only if it has never been allocated.** If it is in
  use you are told so, and if it has any allocation history it is kept,
  because that history must stay.
- **A category can be deleted only when it has no assets**, and a batch only
  when no asset uses it.

## **Import / Export**

- **Import** (needs `asset.add_asset`) loads assets from a spreadsheet.
  Download the template first. The columns are Asset name, Description, Serial
  No., Purchase date, Purchase cost, Category, Status, and Batch number.
  Categories and batches that do not exist yet are created. Rows that fail are
  returned in a file with an Error column that says what was wrong (for
  example a duplicate serial number).
- **Export** writes the same columns to an Excel file, for the selected rows
  or for a filtered set. It needs export access.

## **Automation**

Two daily scheduled jobs keep expiry handling hands-off:

- **Expiry notifications**: once a day, any asset whose warranty expiry date
  minus its own **Notify Before (days)** lands on today gets a notification
  sent to its owner, or to a superuser if it has no owner.
- **Auto-expire**: once a day, any asset whose expiry date has passed is
  moved to **Not Available**. **Expired assets cannot be allocated**; only
  assets that are Available and either have no expiry date or one in the
  future can be picked.
