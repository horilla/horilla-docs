# **Asset Renewal**

Asset Renewal lists allocated assets whose warranty is about to end or has ended, and lets you move the allocation to a replacement asset.

![Asset Renewal page](media/asset-renewal.png)

*Active allocations riding on an asset that is about to expire, or already has.*

**Asset Renewal** opens from **Actions → Asset Renewal** on the **Asset
Allocation** tab and needs `asset.change_assetassignment`. It lists every
active allocation whose asset's warranty ends within the next 30 days or has
already ended, soonest first, with its own search and filter. It is the "what
do I need to deal with before it lapses" view, rather than a general expiry
report (that is the Dashboard's Expiring Soon panel). The page is titled **Asset Renewal** and has a search box, **Filter**, and a
**Select** button. The columns are Employee, Asset, Category, Warranty Expiry
Date, **Days Left**, and Actions. **Days Left** reads "27 days left" for an
asset still in warranty and "Expired 18 days ago" in red once the date has
passed. Each row has a red **Reassign** button in the Actions column.

![Reassign Asset form](media/asset-reassign-form.png)

*Reassign: swap the allocation onto a replacement from the same category.*

**Reassign** on a row opens the **Reassign Asset** pop-up. It shows the
**Employee** and the **Current Asset** as read-only text, then a **Replacement
Asset** dropdown and a **Reassign** button. Only assets that are Available, not expired, and in the same
category are offered. The allocation then points at the replacement, the move
is recorded in the lifecycle of both assets as a **Reassigned Out** event on
the old asset and a **Reassigned In** event on the replacement, and the old
asset goes back to Available (unless it has expired). If the replacement is
now fully allocated it becomes In Use.

The allocation itself moves, together with the service requests raised on it.
So afterwards the replacement's lifecycle shows the employee as a holder
(**Held By**, **Times Allocated**, **Service Requests**) and carries the
service events, while the old asset's lifecycle shows only its **Reassigned
Out** event, **Held By** reads "—", and its **Times Allocated** drops to 0. Worth knowing: it changes which
*asset* the allocation points to but not the specific unit the old allocation
was using, so follow up with a return on the old allocation if that unit
needs to be cleaned up.
