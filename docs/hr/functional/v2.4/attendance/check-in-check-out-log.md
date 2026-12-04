# **Check-in / Check-out Log**

The Check-in / Check-out Log has one row for every individual punch.

![Check-in / Check-out Log](media/check-in-check-out-log.png)

*The punch log: one row per clock-in and clock-out.*

**Attendance → Check-in / Check-out Log** has one row for every individual punch, rather than one per day. The columns are **Employee**, **Attendance Date**, **In Date**, **Check In**, **Check Out**, **Out Date** and **Duration** (HH:MM:SS). It is useful for seeing the exact times, including several punches in a day, and for spotting a punch with no check-out. A punch that was never closed has a **None** check-out and a runaway duration (for example 331:46:24), and its row is highlighted. You see your own punches and your team's. Users with `attendance.view_attendanceactivity` see everyone.

Search and a filter panel (attendance date, in and out times, dates, name or badge, department and more) narrow the list. Group By offers 13 fields, including nested grouping. Clicking a row opens a **Details** pop-up with the date, day, times, duration, shift and work type.

The **Actions** menu has **Export**, and **Import** and bulk **Delete** for people who may delete activities (`attendance.delete_attendanceactivity`, or a reporting manager for Import).
