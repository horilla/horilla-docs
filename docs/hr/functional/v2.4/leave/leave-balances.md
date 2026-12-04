# **Leave Balances**

**Leave Balances** shows how many days each employee holds of each leave type, and is where leave types are assigned.

Go to **Leave → Leave Balances**. This is everyone's balances in one place. It is different from the cards on My Leave Requests, which show only your own. A reporting manager can open it and manage their team without any extra permission. People with the full permission see everyone.

![All Leave Balances list grouped by leave type, with search, filter, actions, create, select, group headings and row icons](media/balances-list.png)

1. Search
2. Filter and Actions
3. Create
4. Select
5. A group heading with its own Assign Leave button
6. Expand All and Collapse All
7. The row icons

The page opens grouped by leave type. Each group heading shows the leave type, how many balances are in it, an **Assign Leave** shortcut for that type and its own page controls. **Expand All** and **Collapse All** open or close every group. You can change the grouping from the bar above the table, or add a second level with **Add level**. The columns are Employee, Badge ID, Leave Type, Available Days, Carryforward Days, Total Leave Days, Assigned Date and Taken Leaves. When the list is not grouped, a **History** column also shows. A leave type without a limit shows **No Limit**. **Taken Leaves** counts approved leave that starts on or after the assigned date. **Actions** on the navbar holds the bulk options. Tick the rows you want (or use **Select** to pick them all), then choose an action to apply it to every ticked row at once, such as **Delete** or **Export**. **Import** loads balances from a spreadsheet and does not need any rows ticked.

The three icons at the end of a row are:

- **Leave Ledger** opens the running statement. A small red dot on it means a reset or carryforward expiry is overdue.
- **Edit** changes the available and carryforward days.
- **Delete** removes the balance.

**Create** appears only if you have permission to add balances.

## **Assign a leave type**

![Assign Leaves form with leave type and employee pickers](media/balances-assign-form.png)


*The Assign Leaves form.*

- **Leave Type** — the leave types to assign. You can pick several. The compensatory leave type is offered only while compensatory leave is on.
- **Employee** — the people to assign them to. You can pick several. The picker has a **Filter** shortcut that narrows the list, for example by department, so you do not have to scroll.

Saving makes one balance for each employee and leave type that does not exist yet. It starts with the leave type's **Total Days**. Combinations that already exist are skipped with a message, and each person is told about the new balance.

If an employee does not meet the leave type's [eligibility conditions](/hr/functional/v2.4/leave/configuration#eligibility-conditions), they are skipped and a warning names the person, the leave type and the reason.

You can also assign from **Configuration → Leave Types**. That dialog lets you set a different number of starting days for each person.

## **Update several balances at once**

Tick rows. Three buttons appear above the table.

![Two balances selected with the Unselect, Select and Update buttons](media/balances-selected.png)

1. The selection buttons
2. The selected rows

![Bulk update form for leave balances](media/balances-bulk-update-form.png)

1. Add Available Days

*It adds to every selected balance, while the other fields replace values. The window is titled with the number of records selected.*

**Update** changes only the fields you fill in, for everyone selected.

- **Leave type** — moves the selected balances to another leave type.
- **Available days** — replaces the available days on every selected balance.
- **Carryforward days** — replaces the carried-forward days.
- **Total leave days** — replaces the total leave days.
- **Assigned date** — replaces the assigned date.
- **Add Available Days (1)** — adds this number to every selected balance instead of replacing it. This is handy for a top-up, such as one extra day for a whole team.

Each change is saved the normal way, so the total is recalculated and the change appears in each ledger.

## **Edit a balance**

![Edit form with available days and carryforward days](media/balances-edit-form.png)


*The edit form for one balance.*

- **Available Days** — the days the employee can still take.
- **Carryforward Days** — the days carried over from the last period.

**Total Leave Days** cannot be edited. It is worked out for you. The employee is told when their balance is edited, and the change appears in the ledger.

## **Balance details**

![Balance details with leave type, available days, carryforward, total, assigned date and reset date](media/balances-detail.png)

1. The employee
2. The fields
3. Edit and Delete
4. The previous and next arrows

Click a row to open the details. They add **Leave Reset Date**, the date this balance resets next, which is not a column in the table.

## **How a balance changes**

A balance moves in these ways, and each one leaves a row in its ledger.

- **Assignment.** The balance is created with the leave type's Total Days.
- **An approved leave.** Its days are taken off. A manager's approval uses carried-forward days first. A leave type that needs no approval uses available days first.
- **A rejected or cancelled leave.** The days go back.
- **An approved allocation request.** The days are added. Rejecting an approved one takes them off again.
- **An approved compensatory request.** The days are added to the compensatory leave type.
- **A reset.** Unused days (available plus carried forward) move into carryforward, up to the leave type's maximum, and Available Days go back to the Total Days. With *No Carry Forward*, unused days are lost.
- **A carryforward expiry.** Carried-forward days drop to zero when the expiry date passes.
- **A manual edit or bulk update.**

## **See also**

- [Assign leave to employees](/hr/functional/v2.4/leave/guides/assign-leave-to-employees)
- [The Leave Ledger and Resets](/hr/functional/v2.4/leave/leave-ledger)
