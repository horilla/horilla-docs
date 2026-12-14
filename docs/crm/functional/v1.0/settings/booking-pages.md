# Booking Pages

Publish a page where someone outside the CRM can book time with a host.

## Overview

Go to **Settings → General → Booking Pages**. The page title is **Booking Pages**, and the line under it reads “Create booking pages so others can schedule time with you.” Click **New** to add one. Each row has **Edit**, **Availability**, **Embed** and **Delete**.

People who only have view-own access still see **My Jobs → My Bookings** and the meeting activities that belong to them. See [My Bookings](/crm/functional/v1.0/myjobs/bookings).

![Booking Pages list with Title, Host, Duration, Online Meeting and Meeting Provider](../assets/shots/guide-booking.png)

*Booking Pages.*

## What a booking page stores

- **Title**, **Description** and a **Slug** used in the public URL.
- **Host** and **Participants** (at least one is required).
- **Meeting Type**: **Group** or **One-to-One**, with an assignment mode, optional confirmation and an **Outgoing Mail Server**. See [One-to-One team booking](#team-booking).
- **Business Hour** and **Shift Hours**. Break windows inside a shift are not offered as slots.
- **Duration**, buffers before and after, **Max Bookings Per Day**, **Advance Notice** and **Booking Window** in days.
- **Online Meeting** and a **Meeting Provider**, or a **Location** for an in-person meeting.
- **Custom Questions** asked of the booker.
- A reminder a set number of hours before the meeting.
- Whether rescheduling and cancellation are allowed, and the cutoff in days for each.
- Mail templates for confirmation, cancellation and reschedule, and a brand colour.

## Create Booking Page

Click **New**. The form title is **Create Booking Page**. **Host** is the signed-in user, and **Slug** is built from the title. Neither is shown on the form.

![Create Booking Page form with title, duration, online meeting, buffers and email templates](../assets/shots/guide-booking-create.png)

*Create Booking Page. Save stores it. Save & New stores it and opens a blank form.*

| Field | Description |
| --- | --- |
| Title | Name of the page. Placeholder: e.g. 30-Minute Intro Call. |
| Shift Hours | Optional shift whose hours are offered instead of the company business hours. Placeholder: Select Shift Hours. |
| Description | Text shown with the page. Placeholder: Enter Description here... |
| Duration (minutes) | Length of each slot. The form opens at 30. |
| Online Meeting | **Yes**  or  **No** . Yes asks for a Meeting Provider. No asks for a Location. |
| Participants | Other people on the meeting. Filter narrows the list. At least one is required, for Group and One-to-One pages, and the label carries a star. |
| Meeting Type | **Group**  (the host and participants join, one booking per time) or  **One-to-One**  (each booking goes to one free participant). The fields for assignment and confirmation appear only when they apply. |
| Outgoing Mail Server | Server every booking mail of this page is sent through. Required on new pages. An older page that has none keeps using the company's primary outgoing server. |
| Advance Notice (minutes) | How soon a slot can be booked. Opens at 60. |
| Booking Window (days) | How far ahead a visitor can book. Opens at 30. |
| Buffer Before / Buffer After | Minutes kept free around each booking. Both open at 0. |
| Reminder (hours before) | When to send the reminder. Leave it blank for no reminder. |
| Allow Rescheduling / Reschedule Cutoff (days) | Yes shows the cutoff. Opens at 1 day. |
| Allow Cancellation / Cancel Cutoff (days) | Yes shows the cutoff. Opens at 1 day. |
| Email templates | Confirmation, Cancellation and Reschedule templates. |
| Max Bookings Per Day | Optional daily limit. |
| Brand Color | Colour used on the public page. |

Click **Save** to store the page, or **Save & New** to store it and open a blank form.

## One-to-One team booking

On a **One-to-One** page each booking goes to one free participant, so a time stays open until everyone is taken. Availability is counted per person: someone who is unavailable or already booked is skipped.

| Setting | Behaviour |
| --- | --- |
| Assignment Mode | **Automatic**  picks the person with  **Least Booked**  (fewest bookings in the last 30 days) or by  **Rotate** .  **Manual**  leaves the booking unassigned until a user with the Change Booking permission chooses a free person from the  **Assigned To**  dropdown. The person is emailed. |
| Require Confirmation | Off by default, so existing pages behave as before. When on, a new booking waits as  **Pending**  until it is confirmed. |
| Confirmed By | The  **Assigned Member**  or the  **Page Host** . |
| Auto Cancel After Hours | A pending booking is cancelled after this many hours. 0 means never. A task checks every 15 minutes. |
| Pending Bookings Block The Slot | Whether a pending booking keeps its time from being booked by someone else. |

- A person with a pending or confirmed booking cannot be removed from a One-to-One page.
- Without confirmation a booking is confirmed at once, unless the person it is with has not connected the page's meeting provider. It then waits as Pending.
- The meeting link is made with the assigned person's own Zoom, Google Meet or Microsoft Teams account (the host's when nobody is assigned), with no fallback to another account. An online page must name a meeting provider, and confirming is refused until the person has connected it.
- **Max Bookings Per Day** counts each person's own bookings on a One-to-One page and stays a page limit on a Group page.
- Emails: a “request received” mail (no link) for a pending booking, an approval request to whoever confirms, an assignment mail, and the meeting link to the assigned person when someone else confirms. Reminders are skipped for pending online bookings with no link.
- Two visitors cannot take the same time or person: the time is checked again under a lock when a booking is created or rescheduled.

## Availability

On a row, click **Availability**. The dialog title is **Availability** followed by the page title.

A badge names the schedule in use: **Shift Hours** when the page has a shift, otherwise **Business Hours**. **Weekly Schedule** lists each day as open, with the start and end, or **Closed**. **Host Unavailability** lists blocks set for the host and participants. When there are none, it says “No unavailability blocks set.”

![Availability dialog for On-site Consultation with weekday hours and closed Saturday and Sunday](../assets/shots/guide-booking-availability.png)

*Availability. The weekly schedule, then any host unavailability.*

## Share & Embed

On a row, click **Embed**, the share icon. The dialog title is **Share & Embed** followed by the page title.

**Public Booking Link** is the URL a visitor opens. **Embed Code** is an iframe for another site. **Copy** copies either one.

![Share and Embed dialog with the public booking link and iframe code](../assets/shots/guide-booking-share.png)

*Share & Embed. Copy the link or the iframe.*

## Public page

The visitor picks a day from the date strip, then a free slot. The booking stores the booker's name, email, start and end, timezone, answers, status and, for an online meeting, the meeting URL. A confirmed booking can create the related meeting activity. A pending booking shows **Request received** on the confirmation page.

A new booking is announced to the CRM as a `meeting.scheduled` event. The Leads app listens to it: it finds a lead or contact by email, creates a lead when there is none, and creates the meeting activity. The booking app itself no longer depends on the CRM. The meeting record follows the booking: cancelled when the booking is cancelled, completed when it is completed, and scheduled again when a cancelled or completed booking is brought back. Meetings you changed by hand are left alone.

## Expected Behaviour

- Slots that fall in a break, inside a buffer, inside the advance-notice window, or past the daily maximum are not offered.
- A booker can reschedule or cancel only when the page allows it and the cutoff has not passed.
- A host with only their own bookings still opens My Bookings.
