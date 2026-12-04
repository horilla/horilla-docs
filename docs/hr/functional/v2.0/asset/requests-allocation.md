# **Requests & Allocation**

This page holds the whole request, allocate, service and return cycle: your own assets, asset requests, service requests and allocations.

**Assets → Requests & Allocation** has up to four tabs, each with a count
badge, a search box, and **Filter**. The rest of the toolbar differs by tab,
and every list has a **Select** button. An ordinary employee sees the first
three tabs; **Asset Allocation** needs `asset.view_assetassignment`.

## **My Assets**

![My Assets tab](media/my-assets-tab.png)

*Your own assets. From here you report a problem with Request Service.*

The assets currently or previously allocated to you, with their category (the
warranty date and status are on the employee profile's Asset tab instead). It has only search and Filter. Each row's **Actions** column holds
a **Request Service** button (see [Service requests](/hr/functional/v2.0/asset/requests-allocation#service-requests)), and
the employee holding an asset can also click to ask for it to be returned,
which notifies everyone with `asset.change_assetassignment`.

## **Asset Request**

![Asset Request tab](media/asset-request-tab.png)

*Every request, with quick Approve and Reject actions in the row.*

The columns are Request User, Asset Category, Requested Date, Status, and
Actions. You see your own requests, and your reporting line's if you manage
people. **Create** raises a request.

![Asset Request form](media/asset-request-form.png)

*Requesting an asset: by category, not a specific unit.*

The form has **Requesting User** (filled in with yourself), **Asset
Category** (both required), and an optional **Description**, with **Save** and
**Save And Add Another**. Users with `asset.add_assetrequest` can change the
requesting user to raise a request for someone else. A request starts as
**Requested**. An approver (anyone with `asset.add_assetassignment`) can then:

- **Approve** it. This opens the allocation form for that employee, limited to
  available assets of the requested category (and, for multi-unit assets, the
  unit to hand over). Only on saving that form does the request become
  **Approved**, and the employee is notified.
- **Reject** it. The request becomes **Rejected** and the employee is
  notified. Once a request is Approved or Rejected its buttons are greyed out.

## **Service Request**

![Service Request tab](media/service-request-tab.png)

*Service requests, colour-striped by status, with the status changeable in the row.*

Service requests, scoped like asset requests. The status buttons filter by
status, each row has a matching coloured stripe, and the **Status** column is
a dropdown so it can be changed in place. The row buttons are **History**,
**Add Note**, and **Return**, and the last two show only for users with
`asset.change_assetassignment`. **Add Note** opens a small **Add Note**
pop-up with a text box ("Add a note...") and a **Save** button. The note is
added to the request's notes log, and to the asset's lifecycle as a **Service
Note Added** event.

## **Asset Allocation**

![Asset Allocation tab](media/asset-allocation-tab.png)

*Every allocation, active or returned.*

Every allocation, with **Actions** (which holds **Asset Renewal**) and
**Create** to allocate directly. The columns are Allocated User, Asset, Asset
Item, Assigned Date, Return Date, Return Status, Options, and Actions. For an
asset still out, Return Date reads "Allocated", Return Status reads "None",
and the Actions column has a red **Return** button. For a returned one it
shows the real date and status, the Actions column reads "Returned", and the
**Edit** option is greyed out.

Clicking a row opens a **Details** pop-up with the employee's department and
job position, who handed the asset out, the dates, the asset and item, the
state of its latest service request, the return description, and a **Return**
button.

### **Allocating an asset**

![Asset Allocation form](media/asset-allocation-form.png)

*Allocating an asset directly, with no request involved.*

An allocation is created either by approving a request, or directly with
**Create** on this tab. The form has **Asset**, **Assigned To**, **Assigned
By** (filled in with you), and **Assign Condition Images**, all required. If
only one unit is free it is picked for you; if several are, an **Asset Item**
field appears and you must choose. Either path flips that unit to **In Use**,
and when every unit of the asset is out, the asset itself becomes **In Use**.

- The form only lists assets that are **Available and not expired**.
- The form opens for users who can see the Asset Allocation tab, but saving
  it needs `asset.add_asset`, so give both permissions to whoever hands assets
  out.
- A direct allocation sends the employee **no notification**; approving a
  request does.

### **Returning an asset**

![Asset Return form](media/asset-return-form.png)

*Completing a return, with photo evidence of the condition.*

A user with `asset.change_assetassignment` clicks **Return** on the
allocation. The **Asset Return** form asks for a **Return Status**, a
**Return Date** (today by default, not in the future), a **Return Condition**
note, and **Return Condition Images**. Photos are required unless the status
is **Lost**. The status decides what happens next:

| Return status | Effect |
|---|---|
| **Healthy** | The unit goes back to **Available**, and the asset's status is recomputed. |
| **Minor damage** or **Major damage** | The return is recorded and the asset's usable **Quantity** goes down by one (for a single-unit asset the asset becomes **Not Available** instead). The returned unit itself is **not** relabelled Damaged and is not freed, so correct it by hand afterwards if needed. |
| **Lost** | The unit is marked **Lost**, and the asset's quantity goes down in the same way. |

When an asset is returned, any open service request for that allocation is
closed as **Returned**. If **Asset Fine** is on (see
[Asset Rule](/hr/functional/v2.0/asset/rule)) and the Payroll module is installed, the
form also shows an **Add Fine** button to charge the employee.

## **Service requests**

![Service Request form](media/service-request-form.png)

*Raising a service request from My Assets.*

An employee who holds an asset raises a **Service Request** from **My
Assets**: the pop-up is titled with the asset's name and asks for one
required **Description** of the problem. Users with
`asset.change_assetassignment` can also raise one for any active allocation
by picking it from a list. Worth knowing:

- Everyone with `asset.change_assetassignment` is notified when one is
  raised.
- Each allocation can have only **one open request** (Requested or In
  Progress) at a time, and a request can only be raised against an allocation
  that is still active.
- Statuses are **Requested**, **In Progress**, **Completed**, **Rejected**,
  and **Returned**.
- Setting a request to **Completed** or **Rejected** stamps who resolved it
  and when, and notifies the employee. The other statuses send no
  notification.

![Service Request detail pop-up](media/service-request-detail.png)

*The detail pop-up: a status stepper, the issue, a notes log, and history.*

Clicking a request opens its detail pop-up: the status as a stepper, then the
asset, requested date, issue description, and the **notes**. Users with
`asset.change_assetassignment` move the status along and add notes; notes pile
up as a log showing who wrote each one. **History** lists every other request
raised on the same allocation.

## **On the employee profile**

![Asset tab on an employee profile](media/profile-asset-tab.png)

*The Asset tab on an employee's profile.*

The employee profile has an **Asset** tab, visible to the employee
themselves, their reporting manager, and anyone with `asset.view_asset`. It
shows the employee's allocations and asset requests. The employee, and users
with `asset.add_assetrequest`, can raise a request from it.
