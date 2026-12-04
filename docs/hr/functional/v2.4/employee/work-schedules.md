# **Work Schedules**

**Work Schedules** is for repeating schedules and the day-by-day roster, rather than one-off requests.

Go to **Employee → Work Schedules**. This is for repeating schedules rather than one-off requests. There are three tabs.

## **Rotating Shift Assign**

![Rotating Shift Assign tab](media/work-schedules-rotating-shift.png)

1. The tabs
2. The toolbar
3. The list
4. The row actions

Here you put people on a shift pattern, for example "Morning to Night, rotate after 7 days". The columns are Employee, Rotating Shift, Based on, Rotate, Start Date, Current Shift, Next Switch and Next Shift. The *Next Switch* date and *Next Shift* are worked out for you.

![Rotating Shift Assign form](media/work-schedules-rotating-shift-form.png)

1. Employees
2. Rotating Shift
3. Start Date
4. Based On
5. Rotate After Day
6. Save

**Based On** can be *After* (a number of days), *Weekend* (a weekly switch on a chosen day) or *Monthly* (a day of the month). The rotating shift patterns themselves are defined in [Configuration](/hr/functional/v2.4/employee/configuration).

::: info After 2.4.0: rotations on the roster
Read from the source of 2 December 2026. Saving a rotation writes the shift for each day onto the roster, 60 days ahead, and a job that runs every night at 00:10 keeps that window filled. The **Current Shift**, **Next Switch** and **Next Shift** columns are refreshed from it. A rotation no longer changes the shift on Work Information; the roster decides. Deleting a rotation clears its future days. A shift request on the same days wins over the rotation, and a day a planner set by hand wins over both. The older four-hourly jobs that switched shifts are switched off in this source. Rotating **work types** still use their own job, unchanged.
:::

## **Rotating Work Type Assign**

![Rotating Work Type Assign tab](media/work-schedules-rotating-work-type.png)

1. The tabs
2. The toolbar
3. The list

The same idea for work type, such as "WFO to WFH".

## **Shift Roster**

![Shift Roster tab with the Roster Planner](media/work-schedules-shift-roster.png)

1. The tabs
2. The toolbar
3. The date range filter
4. The roster

The **Roster Planner** plans shifts and week-offs day by day for a date range. It opens on the current week. Only people with the *change roster* permission can plan for others. Everyone else sees only their own reports. Each row is a person and each column a day, with the shift name in the cell and **OFF** for a week-off.

## **After 2.4.0: the roster decides who works when**

*Everything in this part is read from the source of 2 December 2026 (33 changes after the 2.4.0 release). The demo workspace does not run it yet, so the screenshot above is from before these changes and the planner may look a little different. We have not run these screens.*

In 2.4.0 the roster was a planning board next to the real shift data. In the latest source it **is** the real shift data. For every person and every day, Horilla works out one answer: working (on which shift, from what time to what time, with how many minimum hours), week off, holiday or weekly off day. It picks the first rule that fits:

1. **A roster entry you made by hand** (a shift or a day off) and published. It wins over everything, even a holiday.
2. **A holiday** that applies to everyone, or that lists the person.
3. **A weekly off day** from Settings → Organization → Weekly Off Days.
4. **A roster entry written by a shift request or a rotation.**
5. **The person's own shift** from Work Information: its schedule for that weekday. If the shift has no schedule on that weekday, the day is a week off. A person with no shift at all counts as working, with no shift.

Attendance reads this answer when someone clocks in or out (which shift, the start and end times, the minimum hours, whether the day is a night shift, and whether the day counts as a holiday for overtime), when the daily work records are created, in the monthly summary and reports, when leave days are counted, in the dashboard's "expected today" numbers, and in the attendance summary that payroll uses. So a change made in the roster shows up in all of those.

**Roster Planner changes**

- **Click a cell** to edit one person and one day. The window shows what is in force now (*Current*): a holiday, a weekly off, a day off, or the shift with its times. It also shows where that came from (*Manual*, *Shift Request*, *Rotating Shift* or *Default*), whether it is a *Draft*, and any approved leave that day.
- The fields are **Shift**, **Day off**, **Published**, **Start Time**, **End Time**, **Minimum Working Hours** and **Notes**. Tick **Day off** and the shift and times are cleared. The three time fields are for days when the shift you choose has no schedule on that weekday: then they are required. If the shift does have a schedule, leave them alone and the schedule is used.
- **Clear** removes your entry, and the day goes back to the next rule in the list above.
- **Dates before today cannot be changed.** The window opens read-only for them.
- **Draft and Publish.** An entry that is not published is a draft and is invisible to the employee and to attendance. **Publish** asks for a department (or all), a *From Date* and an optional *To Date*, and makes the drafts in that range visible. Only dates from today onward are published.
- **Import Roster** reads a file you fill in from **Download Roster Template**, for a *Start Date* and *End Date*. The result window counts rows *Created*, *Updated* and *Skipped*, and lists rows *Before today* that were left out.
- The quick filters are **This Week**, **Next Week**, **Previous Week**, **This Month**, **Next Month** and **Previous Month**.

**Who can use it.** *View roster* opens the planner for everyone's roster. *Change roster* edits cells and publishes. *Add roster* imports. People without a permission see only the rosters of their own reports. Employees see their own published days under **My Roster**.
