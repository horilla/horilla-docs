# **Weekly Off Days**

This page belongs to the **Organization** group of Settings, which describes the company: which companies exist, how it is divided into departments, which job positions and roles belong to them, and which days are weekly days off. The pages need the *view* permission for their own item. Ravi, Sofia and Tom could not open any of them.

::: warning Careful
Weekly off days are read by attendance, leave and the shift roster, so a mistake here shows up in several modules.
:::

**Where:** Settings → Organization → Weekly Off Days (`/settings/company-leaves-view/`).

**Who:** People with the *view company leaves* permission.

This page defines the days that are off every week for the whole company, such as Saturday and Sunday. Read from the product code: attendance (working days and the monthly summary), leave requests (days are not counted as leave) and the shift roster all read this list, so a mistake here shows up in several modules.

::: info After 2.4.0: where it sits in the roster order
(read from the source of 2 December 2026). The roster now decides every person's working days. A published roster entry made by hand wins first, then a holiday, then **this list**, then entries written by shift requests and rotations, and last the person's own shift schedule. So a weekly off day applies unless a planner set that person and day by hand, or it falls on a holiday. A shift with no schedule on a weekday is also treated as a week off for the people on it, even when that day is not in this list. See the [Employee chapter](/hr/functional/v2.0/employee), section *After 2.4.0: the roster decides who works when*.
:::

![Weekly Off Days list](media/settings-weekly-off-days.png)

1. The search box
2. Filter
3. Create
4. The table
5. The Edit and Delete icons

The table has **Based On Week**, **Based On Week Day**, **Company** and **Actions**. The sample company has two rows: **All** weeks, **Sunday** and **All** weeks, **Saturday**. Click a row to open its details with **Edit** and **Delete** and arrows to move to the next record. **Filter** offers one filter, *Weekly Off Day*.

Click **Create** to add a rule.

![Create Weekly Off Days window](media/settings-weekly-off-days-form.png)

1. Based On Week
2. Based On Week Day
3. The Save buttons

- **Based On Week** says in which weeks the day is off: **All** (the default), or just the **First, Second, Third, Fourth** or **Fifth Week** of the month.
- **Based On Week Day** is required: Monday to Sunday.

For example, "Second Week, Saturday" makes only the second Saturday of each month a day off, and "All, Sunday" makes every Sunday a day off. The same week and day pair cannot be added twice (read from the product code). The form does not ask for a company; the list shows which company each rule belongs to.
