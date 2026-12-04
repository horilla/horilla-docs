# **Attendance Rules**

Attendance Rules holds the company-wide switches for how attendance is marked. It is a one-time company setup rather than something used day to day.

![Attendance Rules settings page](media/attendance-rules.png)

*Company-wide switches for how attendance is marked.*

**Settings → Attendance → Attendance Rules** holds the switches below, **per company** (the company currently selected). Each section shows only if you hold its permission, and the last three only when their optional app is installed.

- **Enable Check In/Check Out**: shows the navbar button. Changing it needs `attendance.change_attendancegeneralsetting`.
- **At-Work Tracker**: the live worked-hours counter on the button. On by default.
- **Track Late Arrival & Early Departure** (needs `base.view_tracklatecomeearlyout`): the master switch for the flags. On by default. When off, no new flags are created and the sidebar entry is hidden.
- **IP Login Restriction** (needs `attendance.add_attendance`): when on, an **Allowed IPs** list appears.
- **Activate Biometric Attendance**: adds a **Biometric Devices** submenu under Attendance (needs the `biometric` app). The section shows with `base.view_biometricattendance`, but switching it needs `base.add_biometricattendance`. See [Biometric Devices](/hr/functional/v2.4/attendance/biometric-devices).
- **Enable Face Detection**: lets employees mark attendance by face (needs the `facedetection` app). On the web it is only this switch and a small settings form. Employees register their face and mark attendance by face through the Horilla mobile app, which uses the app's API. There is no face-registration page in the browser.
- **Geofencing**: set **Latitude**, **Longitude** and **Radius in Meters**, switch it on with **Start**, and **Save** (needs the `geofencing` app). A company's own fence overrides the global one.

**Allowed IPs**: **Create** opens **Add Allowed IPs**, where **Allowed IP Addresses or Network Prefixes** takes single addresses or network prefixes such as `192.168.1.0/24` (IPv4 or IPv6). Enter them one per line, or separated by a comma **and a space**. A duplicate is rejected. Switching the restriction on with an **empty list blocks every punch**.
