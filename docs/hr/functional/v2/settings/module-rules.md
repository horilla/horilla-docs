# **Attendance, Leave, Payroll, Offboarding and Asset Rules**

These five pages are short lists of switches and numbers. Each belongs to its own module, and each changes how that module behaves. They sit in separate groups of the Settings menu: **Attendance → Attendance Rules**, **Leave → Leave Rules**, **Payroll → Encashment Settings**, **Offboarding → Offboarding Rules** and **Assets → Asset Rule**.

## **What these five pages have in common**

These five pages are short lists of switches and numbers. Each belongs to its own module, and each changes how that module behaves. They sit in separate groups of the Settings menu: **Attendance → Attendance Rules**, **Leave → Leave Rules**, **Payroll → Encashment Settings**, **Offboarding → Offboarding Rules** and **Assets → Asset Rule**.

Things that are true for all five:

- **Switches save at once.** A click on a switch writes the setting straight away and shows a short message. There is no Save button for them. We only looked at the pages and never clicked a switch.
- **The settings follow the company switcher.** The red banner on top says "Company-specific settings: You are currently setting these settings for Lakeside Works Inc. company specifically." Choose another company, or **All companies**, in the top bar to edit theirs. Encashment Settings is the exception: it is one record for the whole installation (read from the product code).
- **A page only shows the parts you may change.** The Attendance, Encashment, Offboarding and Asset pages open for anyone who is signed in, but each block is hidden unless you hold its permission. We checked three accounts:
  - **Maya (administrator)** sees every block.
  - **Tom** has a Settings icon with five menu entries: System Preferences, Attendance Rules, Leave Rules, Encashment Settings and Offboarding Rules. Attendance Rules shows only the Check In/Check Out block, Leave Rules only the Compensatory Leave block and Offboarding Rules only Notice Period. There is no Asset Rule entry for him.
  - **Ravi and Sofia** have no Settings icon and an empty menu. If they type the address of Attendance Rules, Encashment Settings, Offboarding Rules or Asset Rule they get a bare page with only a title and no blocks. The Leave Rules address sends them to their dashboard.

## **Attendance Rules**

Go to **Settings → Attendance → Attendance Rules** (`/attendance/attendance-rule-view/`). It gathers the switches that decide how people record attendance. Leave a switch alone unless you know what it changes.

![Attendance Rules page with five blocks](media/settings-attendance-rules.png)

1. The Attendance group
2. Check In/Check Out
3. Time Runner
4. Track Late Arrival & Early Departure
5. IP Restriction

| Block and switch | What it changes |
|---|---|
| **Check In/Check Out**: *Enable Check In/Check Out* (on by default) | Shows or hides the Check-In/Check-Out button in the top bar and allows or blocks clocking in and out in the browser. Punches that come from a biometric device are not affected (read from the product code). |
| **Time Runner**: *At-Work Tracker* (on by default) | Shows the hours worked so far today, live, inside the Check-In button. |
| **Track Late Arrival & Early Departure** (on by default) | When on, clocking in after the shift start (beyond any grace time) records a late arrival, and clocking out before the shift end records an early departure. The *Late Arrival & Early Departure* page appears in the Attendance menu. When off, no new records are made and that menu entry disappears. Old records stay (read from the product code). |
| **IP Restriction**: *IP Login Restriction* (off by default) | When on, check-in and check-out are accepted only from the IP addresses or network ranges you list. A list with an add button appears under the switch (read from the product code, because the switch is off in the sample). Biometric device punches are exempt. |

::: warning Do not switch IP Login Restriction on with an empty list
The product treats "restriction on, nothing listed" as "nobody is allowed", so every browser check-in and check-out is refused with "Check-In Restricted: Your current network is not authorized" (read from the product code; we did not try it). The Allowed IP form takes one or more addresses or network prefixes (for example `203.0.113.0/24`) and checks that they are valid.
:::

![Attendance Rules lower half: biometric, face detection and geofencing](media/settings-attendance-rules-geofencing.png)

1. Biometric Attendance
2. Face Detection
3. Geofencing

| Block | What it changes |
|---|---|
| **Biometric Attendance**: *Activate Biometric Attendance* | Adds the **Biometric Devices** submenu to Attendance, where you connect the devices. It is on in the sample. |
| **Face Detection**: *Enable Face Detection* | Lets employees mark attendance with face detection. Off in the sample. |
| **Geofencing** | Draws a circle around your workplace. **Latitude** and **Longitude** are the centre, **Radius In Meters** is the size (the sample has 41.8925, -87.6362 and 150 m) and **Start** turns the check on. Press **Save** to store the values. |

With **Start** on, a check-in or check-out from the browser or the mobile app must come from inside the circle. Outside it, Horilla says "Check-In Restricted: You are outside the permitted work location". If the browser does not share its location, the punch is also refused with "Could not verify your location. Please allow location access and try again." A fence set for one company overrides the company-less one, even when that company's fence is switched off (read from the product code). Saving a fence looks the coordinates up on OpenStreetMap's public Nominatim service, so the server needs internet access, and a failed lookup shows a "Geolocation error" (also read from the product code). The Start switch is off in the sample, so nothing is enforced there.

The Biometric, Face Detection and Geofencing blocks show only when those add-ons are installed, which they are on the workspace.

## **Leave Rules**

Go to **Settings → Leave → Leave Rules** (`/leave/leave-rules-view/`). The page opens for people with the *view leave general setting* permission. The Compensatory Leave block also needs the Attendance module and the *view attendance validation condition* permission, and the Past Leave Restriction block needs the *add restrict leave* permission (read from the product code).

![Leave Rules page](media/settings-leave-rules.png)

1. The Leave group
2. The Compensatory Leave Request switch
3. The Compensatory Leave Type card
4. Past Leave Restriction

- **Compensatory Leave Request** (on by default) switches the compensatory leave feature on or off. When it is on, the **Compensatory Leave Requests** page shows in the Leave menu, so people can ask for time off in return for extra work. When it is off, that page disappears and the compensatory leave type is hidden from the leave type lists (read from the product code). The switch saves at once and reloads the page. After 2.4.0 the switch also controls two more places (read from the source of 2 December 2026): the **Assign Leave** window offers the compensatory leave type only while the switch is on, and the compensatory card on the Leave dashboard shows only while it is on.
- **Compensatory Leave Type** appears under the switch only when it is on. It is the one leave type that approved compensatory requests are credited to. The sample shows *Comp Time*, Payment: Paid, Total Days: 100000.0. Click the card to open its details. Its menu there needs the *change leave type* or *delete leave type* permission. If no compensatory leave type exists yet, Horilla creates one called "Compensatory Leave Type" when an administrator opens this page (read from the product code).
- **Restricts Past Date Leave Request Creation** blocks leave requests that start before today. The help text says "only admins and managers can create leave requests for the past dates". The product code is stricter than that text: the only people exempt are superusers (administrators). Managers and HR officers who are not superusers are stopped too, with the message "Requests cannot be made for past dates." The check uses the employee's own company (read from the product code; we did not file a leave request). It is on in the sample. If no setting exists for a company, opening this page creates one that is **on**. Do not confuse it with **Restricted Leave Periods**, a different list in the Leave menu that blocks certain dates for everyone.

## **Encashment Settings**

Go to **Settings → Payroll → Encashment Settings** (`/settings/encashment-settings-view/`). It sets how much money one bonus point or one day of leave is worth when an employee redeems it, and who may redeem leave. The page needs the Payroll module. The blocks show to people with the *change encashment settings* permission, and saving the unit amounts needs the *add* permission (read from the product code).

![Encashment Settings page](media/settings-encashment-settings.png)

1. The Payroll group
2. Encashment Redeem Condition
3. Leave Encashment Eligibility

- **Bonus Unit** is the amount credited for each bonus point redeemed. The sample uses 20. A whole number, 1 by default.
- **Leave Unit** is the amount credited for each day of leave redeemed. The sample uses 245. A whole number. The two boxes share one **Save** button.
- Horilla multiplies: points redeemed times the Bonus Unit, and leave days redeemed (available days plus carried-forward days) times the Leave Unit. The result becomes the amount on the reimbursement request when it is raised (read from the product code). The numbers have no currency of their own. They use the currency of your payroll. The amount is worked out while a request is still in the *Requested* state, so a change in a unit does not alter requests that are already approved or rejected.
- **Enable Leave Encashment** (on) shows or hides the *Leave Encashments* section for employees under **Payroll → Reimbursements & Encashments**. The switch saves at once.
- **Apply to all employees** (on) lets everyone use leave encashment. Switch it off and three picker boxes appear, **Employees**, **Department** and **Job Position**, with their own **Save** button. Leave encashment is then limited to those employees plus everyone in the chosen departments and job positions. We saw the switch only in the on state, so the three boxes were read from the product code.

::: warning Do not leave the restricted list empty
With *Enable Leave Encashment* on, *Apply to all employees* off and nobody picked, the Leave Encashments section is hidden for everyone, administrators included, until you choose who it applies to (read from the product code).
:::

## **Offboarding Rules**

Go to **Settings → Offboarding → Offboarding Rules** (`/offboarding/offboarding-rules-view/`).

![Offboarding Rules page](media/settings-offboarding-rules.png)

1. The Offboarding group
2. Resignation Request
3. Notice Period

- **Allow Resignation Request** (on in the sample, off by default) lets ordinary employees hand in a resignation themselves ("By enabling this normal users can request for their resignation progress"). When it is on, the **Resignation Letters** page shows in the Offboarding menu for people with the *view resignation letter* permission, employees can create a request, and the Offboarding dashboard shows a *Resignation Status* chart. When it is off, only administrators (superusers) can still create resignation letters, and everyone else is told "Feature is not enabled on the settings" (read from the product code). The switch needs the *change offboarding general setting* permission and saves at once.
- **Default Notice Period** is the number of days between a resignation and the last working day. The sample uses 30. Type a whole number of days (0 or more) and press **Save Changes**. When someone is added to an exit stage, Horilla fills *Notice period ends* with today plus these days. If the person has an active contract, the notice period in that contract is used for them instead (read from the product code). The block shows only to people who hold the Payroll *change payroll general setting* permission, which is why Tom sees this block and not the switch above it.

## **Asset Rule**

Go to **Settings → Assets → Asset Rule** (`/asset/asset-rule-view/`). The menu item says "Asset Rule" and the page title says "Asset Rules".

![Asset Rule page](media/settings-asset-rule.png)

1. The Assets group
2. Asset Fine

- **Enable Asset Fine** is the only setting. It is off by default and on in the sample. When it is on, and the Payroll module is installed, the form that records an asset return gets an **Add Fine** button for people who may add loans (the *add loan account* permission). The fine is stored as a "fine" in Payroll's loan and deduction list against that employee and that asset. When it is off the button disappears, and the fine form refuses to open with "Asset fine is not enabled." (read from the product code).
- The switch needs the *change asset general setting* permission. People who may only view it see the switch but cannot change it. Ravi and Sofia see an empty page and Tom has no menu entry for it.
- Opening this page creates the company's setting row (off) if it does not exist yet, which is harmless (read from the product code).
