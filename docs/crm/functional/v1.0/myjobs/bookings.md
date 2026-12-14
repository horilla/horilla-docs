# My Bookings

See the meetings booked with you through a booking page.

## Overview

Go to **My Jobs → My Bookings**. The list is for booking hosts and participants. A user who can view only their own bookings still sees this item and the meeting activities tied to those bookings.

Administrators create the public pages under [Settings → General → Booking Pages](/crm/functional/v1.0/settings/booking-pages).

## What you see

- The booker's name and email.
- Start and end, in the booker's timezone.
- Status, and **Meeting URL**. An online meeting shows **Join**. A booking without a link shows a dash.
- Answers to the page's custom questions.

The status in the list and in the booking detail is a dropdown. Choosing a new status updates the booking at once and shows "Status changed from &lt;old> to &lt;new>." Choosing **Cancelled** opens a **Cancel Booking** modal that asks for a **Cancellation Reason** before the booking is cancelled. The modal has a checkbox, **Include this reason in the email to the customer**. A reason the customer typed is never repeated back to them.

On a One-to-One page, an **Assigned To** column shows who the booking is with. If the page assigns by hand, a user with the Change Booking permission picks a free person from a dropdown (**Select Person**), in the list, in My Bookings or in the detail window. The dropdown always lists the current person.

- Participants of a One-to-One page see only the bookings assigned to them. The host sees all.
- The assigned person can set any status on their own bookings, with no role permission. The page host and superusers can confirm or reject a **Pending** booking. Without those rights the status is read-only.
- A confirmed booking cannot be set back to Pending, and a cancelled booking cannot be brought back into a time that has been taken.
- Upcoming bookings also appear on My Dashboard on the home page.

![My Bookings list with the Meeting URL column](../assets/shots/bookings-1.png)

*My Bookings, including Meeting URL.*
