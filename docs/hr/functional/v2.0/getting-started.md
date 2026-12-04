# **Getting Started**

This page covers signing in, finding your way around, and the controls in the top bar. Everything here is the same on every page of Horilla.

::: info About this page
Written for Horilla 2.4.0. The screenshots were taken on the demo company, "Lakeside Works Inc.", signed in as the administrator. Where something was read from the product code and not run, the text says so.
:::

## **Signing in**

Open your Horilla address in a browser.

![The sign-in page](getting-started/media/sign-in.png)

1. **Username**: your sign-in name.
2. **Password**: the eye icon at the right end shows or hides what you type.
3. **Forgot Password ?** starts a password reset.
4. **Sign In** logs you in.

After a successful sign-in you land on the [Dashboard](/hr/functional/v2.0/dashboard).

::: info Wording in newer code
In the source of 2 December 2026 the sign-in button is labelled **Secure Sign-in**, and the **Forgot password?** link is hidden on a brand-new installation that is still being set up. This is read from the source; we did not run it.
:::

## **The sidebar**

The sidebar on the left is the main way to move around. It lists one entry per module:

**Dashboard, Employee, Attendance, Leave, Payroll, Recruitment, Onboarding, Offboarding, Surveys, Performance, Project, Assets, Tickets, Reports.**

Click a module to open its pages, for example **Leave** opens **Dashboard, My Leave Requests, Leave Requests** and so on. Which pages appear depends on your permissions.

At the top of the sidebar a lock icon pins it open or lets it collapse when the pointer leaves it. The bottom of the sidebar shows the Horilla version (**Version 2.4.0** in the demo), which is worth quoting when you contact support.

## **The top bar**

![Numbered top bar controls](getting-started/media/top-bar.png)

| # | Control | What it does |
|---|---|---|
| 1 | Check-in clock | Records your check-in for attendance. It reads **00:00:00** here because nobody is checked in. Attendance is covered in its own chapter. |
| 2 | Moon / light icon | Switches between the light and dark appearance. Your choice is remembered. |
| 3 | Gear | Opens **Settings**, starting at **System Preferences**. |
| 4 | Help icon (**Take a tour**) | Opens **Product Tours**. |
| 5 | Bell | Opens your notifications. The red number is how many you have not read. |
| 6 | Building icon | Switches company. |
| 7 | Your name | Opens the profile menu. |

### **Take a tour**

![Product tours panel](getting-started/media/product-tours.png)

1. The **Product Tours** list. The demo shows three tours: **Getting Started**, **Welcome to Lakeside HR** and **Dashboard Highlights**. Click a tour to start it. **Welcome to Lakeside HR** is a custom tour that was added to the demo; tours are managed under [Product Tours](/hr/functional/v2.0/settings/product-tours) in Settings.

A tour that is open can be closed with **Esc**.

::: tip First visit
The first time you open the dashboard, Horilla may show a short **Welcome** tour. Press **Esc** to close it. You can reopen it any time from the help icon.
:::

### **Notifications**

![Notifications panel](getting-started/media/notifications.png)

1. The **Notifications** panel lists your notifications, newest first. Each one shows the message, how long ago it arrived and who sent it. The panel scrolls, and a **View all Notification** link at the bottom opens the full list.
2. Three icons at the top: **Notification Sound**, **Mark All as Read** and **Clear Notifications** (names read from the product code; we did not click them, because they change what the demo user sees).
3. One notification, here a task reminder from the Onboarding module.

### **Switching company**

![Company switcher](getting-started/media/company-switcher.png)

1. The list of companies. One Horilla installation can hold several companies. In the demo they are **All Company** and **Lakeside Works Inc.**; a tick marks the company you are working in. The dashboard repeats the choice as **Company: Lakeside Works Inc.** under the page title.

### **Your profile menu**

![Profile menu](getting-started/media/profile-menu.png)

1. Your name and photo. Click them to open the menu. The dot beside the photo is your check-in status.
2. The menu:
   - **My Profile** opens your own employee record.
   - **Change Username** and **Change Password** are for changing your sign-in details.
   - **Logout** ends your session.

## **My views and organisation views**

Many modules have two kinds of page. Pages named **My ...** (for example **My Attendances** and **My Leave Requests**) show your own records. The other pages (for example **Attendances** and **Leave Requests**) are for working with other people's records, so they are the ones an administrator or manager uses.
