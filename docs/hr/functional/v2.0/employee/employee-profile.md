# **Employee Profile**

The **employee profile** holds everything about one person: personal, work and bank information, documents, notes and history. Click a name in the **Employees** list to open it.

Click a name in the list to open the profile. Everyone has one, and other modules add their own tabs to it.

![Employee profile About tab with personal, work and bank information](media/profile-about.png)

1. The header
2. The Actions gear
3. The tab bar
4. Personal Information
5. Work Information
6. Bank Information

Below Bank Information, an **Additional Information** card shows the company's extra fields (the one marked "Badge number" is required).

![The Additional Information card on the About tab with a value for each field](media/profile-additional-information.png)

1. The Additional Information card

*It lists each extra field with its value; a field nobody filled in reads Not set.*

The header shows the photo, name, badge ID, job position, department, email and phone. The coloured dot on the photo shows whether the person is online. An archived employee gets a corner ribbon reading **Archived**. The tab bar is long; the three-dot button at its end opens the tabs that do not fit.

Many items in Work Information are links. Click the department, job position, shift, employee type, reporting manager, work type or company to jump to a short summary.

## **The Actions menu**

![Profile Actions menu](media/profile-actions-menu.png)

1. The gear
2. Its menu

*The menu holds Edit, Export Individual Data, Allocations, Send Mail, Send password reset link, Reset Password, Send Invitation, Archive, Delete and Block Account.*

| Action | What it does |
|---|---|
| Edit | Opens the three-step form for this person. |
| Export Individual Data | Exports this person's records from other modules (attendance, leave and more). |
| Allocations | Opens the allocation window for leave policy, assets, allowances and deductions. |
| Send Mail | Sends an email to the employee. |
| Send password reset link | Emails the standard "forgot password" link. |
| Reset Password | Makes a new random password and shows it once. |
| Send Invitation | Emails a link so the employee can set their own password. |
| Archive / Un-Archive | Removes or restores the employee. |
| Delete | Deletes the employee. |
| Block / Un-Block Account | Stops or restores the login. Only appears when *Restrict Login Account* is on. |

The menu needs the *change employee* permission. An employee looking at their own profile sees a smaller menu with **Edit Profile** and **Send password reset link**, unless the company has switched on *Restrict Profile Edit*. This is also what **My Profile** opens.

![Allocation window for one employee](media/profile-allocations.png)

1. The sections list
2. Login Access
3. Profile completion bars
4. The leave policy, asset, allowance and deduction sections

The Allocations window also shows how complete the profile is (personal, work and bank information) and has a **Login Access** switch. Its details are covered separately.

![Reset password confirmation](media/profile-reset-password-confirm.png)

1. The warning
2. OK

*The warning reads: "This will immediately invalidate the current password. Continue?"*

After you press **OK**, a **Password Reset** window shows the new password with a copy button. It says "Copy these now — they will not be shown again." and offers **Include username** and **Download CSV**. This window was read from the product code; we did not capture it.

![Send Mail window for one employee](media/profile-send-mail.png)

1. Also send to
2. Subject
3. Template
4. Message Body
5. Attachments
6. Send Mail

![Export Data window for one employee](media/profile-export-individual.png)

1. The record type
2. The available fields
3. The export order
4. The date range and Export button

## **The tabs**

| Tab | What you find there |
|---|---|
| About | Personal, work and bank information. |
| Work Type & Shift | Requests and assignments for work type and shift. |
| Groups & Permissions | The permission groups the person belongs to. |
| Note | HR and manager notes. |
| Documents | Documents requested from and uploaded by the employee. |
| Mail Log | Every email sent to the employee. |
| History | A change log across all models. |
| Scheduled Interviews, Leave, Performance, Onboarding, Asset, Attendance, Penalty Account, Payroll, Allowance & Deduction, Bonus Points, Projects | Added by other modules. They only appear when that module is installed. |

![Work Type and Shift tab with five sub-tabs](media/profile-work-type-shift.png)

1. The tab bar
2. The five sub-tabs
3. Create

*The sub-tabs are Work Type Request, Rotating Work Type, Shift Request, Shift Allocation and Rotating Shift.*

![Groups and Permissions tab](media/profile-groups-permissions.png)

1. The tab bar
2. The company notice
3. Employee Permissions
4. Groups with an Add button

Groups and permissions are shown for the company you are working in. The tab is visible to the employee, their reporting manager and administrators, but only a superuser can change it. On the demo workspace the administrator account (Maya Chen) saw this tab on every profile, while an HR Manager login saw it on its own profile but not on a colleague's. The screenshot shows the HR Manager group on Daniel Okafor's profile.

![Note tab with three saved notes](media/profile-notes.png)

1. The tab bar
2. The note box
3. The saved notes

Type a note and press Enter to save it. You can attach files and delete a note later. Employees do not see their own notes unless they are a superuser.

![Mail Log tab](media/profile-mail-log.png)

1. The tab bar
2. The mails with their status

![History tab with filters and an activity list](media/profile-history.png)

1. The tab bar
2. The filters for model, dates and sort order
3. The activity history

History lists what changed, who changed it, when, and the reason you typed in the "Why this change?" window. Pick a model from the first drop-down, such as Work Information, to narrow it down. Which work information fields are recorded is set in [Settings that affect employees](/hr/functional/v2.0/employee/configuration).
