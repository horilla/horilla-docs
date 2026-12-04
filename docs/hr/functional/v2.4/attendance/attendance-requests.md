# **Attendance Requests**

Attendance Requests is where a wrong or missing attendance is corrected.

![Attendance Requests list](media/attendance-requests.png)

*Attendance Requests: corrections waiting for review.*

**Attendance → Attendance Requests** is where a wrong or missing attendance is corrected. It has two tabs with counts: **Requested Attendances** (requests waiting for review, your own and your team's) and **All Attendances** (everyone you can see, with an edit pencil on rows you may change). A coloured legend marks **Bulk-Requests**, **Not Validated** and **Validated** rows. In a request, the changed fields are highlighted.

## **Making a request**

![Attendance Request form](media/attendance-request-create.png)

*Asking for a correction.*

**Create** opens the **Attendance Request** form: employee (yourself, or your team if you are a manager or hold the permission), attendance date, shift, check-in and check-out dates and times, work type, worked hours, a **Request Description** and an optional batch. What happens next depends on whether that day already has an attendance:

- **It does.** The request becomes an **update request**. The proposed values are kept beside the original, and the attendance is flagged as requested. The employee's reporting manager is notified.
- **It does not.** A real attendance is **created immediately** with the requested values, not validated, and flagged as requested. So it also appears in My Attendances (as **Requested**) and in Attendance To Validate.
- **Create Bulk** swaps the form to **From Date** and **To Date** with one set of times, and creates one request per valid date in the range. Dates that already have an attendance become update requests. A future date, or an end before the start, is refused. These rows carry the **Bulk-Requests** mark.

## **Reviewing**

![Request review pop-up](media/request-review.png)

*The review pop-up, comparing the current and requested values.*

Clicking a request opens a **Validate Attendances Request** pop-up with the employee and a **Field / Current Value / Requested Value** table that lists **only the fields that change**, the description, and arrows to move through requests.

- **Approve** (for the reporting manager, or anyone with `attendance.change_attendance`) applies the requested values, marks the attendance validated, records **Approved By**, and recalculates overtime and the late and early flags. The employee and their manager are notified. It is disabled for your own request unless you are a superuser.
- **Reject** (red cross, for permission holders and managers) clears the request and notifies the employee. See the note below about rejected create requests.
- **Edit** changes the proposed values (the manager, a permission holder, or the employee who made the request).
- **Bulk Approve** and **Bulk Reject** on the tab act on the ticked rows and show a done/failed summary. Your own requests are skipped.

::: warning Rejecting a request that created an attendance
Rejecting a request that created a new attendance does not delete that attendance. The row stays as an ordinary, not-validated attendance with the proposed times, and HR should delete it by hand if it is wrong.
:::

Employees can also reach their requests from the **Attendance** tab of their own profile (**Requested Attendances**, **Validate Attendances** and **All Attendances**), and a **Penalty Account** tab lists any penalties (see [Seeing your own penalties](/hr/functional/v2.4/attendance/late-early#seeing-your-own-penalties-employee-view)).
