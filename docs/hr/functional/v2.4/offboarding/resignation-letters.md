# **Resignation Letters**

**Resignation Letters** is where an employee's resignation is requested and decided.

![Resignation Letters list with status dots and row actions](media/resignation-list.png)

*Resignation Letters, opened on the Requested status.*

**Offboarding → Resignation Letters** is where an employee's resignation is
requested and decided. **Turn it on first:** under **Settings → Offboarding →
Offboarding Rules**, switch on **Allow Resignation Request** (see
[Offboarding Rules](/hr/functional/v2.4/offboarding/rules)). While it is off, the list,
the detail pop-up, the profile tab, and the cancel and delete actions refuse
with "Feature is not enabled on the settings", and only superusers can still
open the create form.

A user with `offboarding.view_resignationletter` sees **every** letter in the
selected company; there is no scoping to the employee's own team.

## **The list**

The page is titled **Resignations**, with a search box, **Filter**, and
**Create** in the toolbar. **It opens with a "Status: Requested" filter chip
applied**, with **Save** and a clear cross beside it, so Approved, Rejected and
other letters stay out until you click another status dot or remove the chip. A
list with no match says "No filtered records found at the moment". Five coloured dots above the list
(Cancelled, Cancellation Requested, Rejected, Approved, Requested) filter by
status with one click, and each row has a matching coloured edge.

- **Columns**: Employee, Title, Requested Date, **Notice Period Start**,
  **Notice Period End**, Status, Description (cut at 30 characters, full text
  on hover), a **Comment** button, and Actions. The kebab menu on the header
  shows or hides columns, and the choice is saved in your browser.
- **Search** matches the title, the employee's first or last name, or the badge
  ID.
- **Filter** has Name or Badge ID, Employee, Status, Reporting manager,
  Department, Job position, and a "Planned to resign" date, with an **Add
  filter** area for date ranges on the planned-to-leave date and the created
  date.
- **Group by** offers Employee, planned-to-leave date, Status, Department, Job
  Position, and Reporting Manager. Sorting is on Employee, Requested Date,
  Notice Period Start, and Status.
- **Create** opens the **Create Resignation Letter** form.
- There is no card view, no bulk approve, reject, or delete, and no Export. Each
  letter is decided one at a time.
- A row's **Actions** column holds five icon buttons for a Requested letter: a
  green tick (**Approve**), a red cross (**Reject**), an envelope (**Send
  Mail**), **Edit**, and a red bin (**Delete**). The **Comment** column holds a
  red document button that opens the comments panel. Clicking a row opens its
  detail pop-up.

![Create Resignation Letter form](media/resignation-create.png)

*Creating a resignation letter.*

## **Creating a letter**

Anyone can create their own letter once the setting is on; the
`add_resignationletter` permission only matters in one way: users who hold it
also get an **Employee** field, so they can file a letter **on behalf of**
another employee. Everyone else's letter is created for themselves.

The form has **Save** and **Save And Add Another** buttons. It asks for a **Title** (required, up to 100 characters) and a
**Description** (required, a rich-text editor). That is all. **The planned
leaving date is not asked for.** The letter is stamped with the day it is
created, and that date is what the list, the filters, the grouping, and the
Monthly Exits chart call "planned to leave on". It is the submission date, not
the real last working day; the real notice period is set when the letter is
approved.

- An employee can have **only one active letter** (Requested, Approved, or
  Cancellation Requested) at a time. A second one fails with "A resignation
  letter for this employee is already in 'Requested', 'Approved' or
  'Cancellation Requested' status."
- Titles and descriptions that look like scripts or active HTML are rejected.
- When an employee (without the add permission) submits or edits a Requested
  letter, their **reporting manager** is notified. A letter filed on someone's
  behalf notifies nobody, and every edit sends the manager the notification
  again.
- **Edit** works only while the status is Requested, for the owner or a user
  with `change_resignationletter`. A rejected or cancelled letter cannot be
  changed.

## **Statuses and how a letter moves**

The statuses are **Requested** (the starting status), **Approved**,
**Rejected**, **Cancellation Requested**, and **Cancelled**.

| From | To | Who | How |
|---|---|---|---|
| (new) | Requested | The employee, or a user with `add_resignationletter` on their behalf | Create form |
| Requested | Approved | `change_resignationletter` | **Approve** button and its dialog |
| Requested | Rejected | `change_resignationletter` | **Reject** button, a reason is required |
| Requested | Cancelled | The employee, straight away | **Cancel Request**, a reason is required |
| Approved | Cancellation Requested | The employee | **Request Cancellation**, a reason is required |
| Cancellation Requested | Cancelled | `change_resignationletter`, never on their own letter unless a superuser | **Approve Cancellation** |
| Cancellation Requested | Approved | The same | **Reject Cancellation** |

Rules the system enforces:

- A letter that is already Rejected cannot be approved or rejected again.
- A letter that is Cancelled or in Cancellation Requested cannot be approved or
  rejected from the normal buttons.
- **Reject** opens a small **Rejection Reason** pop-up with a text box and a
  **Save** button.
- Rejecting without a reason fails with "Please provide a reason for rejecting
  the request". A cancellation also needs a reason (up to 255 characters).
- You cannot decide on the cancellation of your own letter.
- Delete is disabled in the interface for Approved and Cancellation Requested
  letters and needs `delete_resignationletter`.

![Approve dialog with the offboarding and notice period dates](media/resignation-approve.png)

*Approving a letter: choose the offboarding and the notice period.*

## **Approving a letter**

**Approve** opens a confirmation, "Do You really want to approve the request?",
with:

- **Add to**: the offboarding the employee will join.
- **Notice period start**: today by default.
- **Notice period end**: the start plus the default notice period (for
  example 1 March 2027 for a 1 December start with a 90-day default; 30 days if
  none is configured), recalculated when you change the start. Both dates can
  be edited.

The dialog has **Confirm** and **Close** buttons. The **Add to** list starts on
the first offboarding in the list.

On approval the employee is added to that offboarding, placed in its
**oldest-created stage**, with the notice start, the notice end, and the notice
length in days saved. The employee is notified ("Resignation request has been
Approved"). **Nothing else happens automatically:** no tasks are assigned, the
employee is not archived, and their login stays active until someone moves them
to the Archived stage. If the employee was already in an offboarding, that
record is reused and moved back to the chosen stage with the new dates.

Worth knowing:

- **Approving needs an offboarding to exist.** If there is none to choose, the
  letter is saved as Approved but no offboarding record is created, and the
  action ends in an error. Create an offboarding in the Exit Process first.
- **An Approved letter can still be rejected**, and the buttons allow it. The
  employee is then not removed from the offboarding, so the letter says
  Rejected while they stay in the pipeline.
- **Approving a cancellation removes the employee from the offboarding**
  ("Resignation cancellation approved. &lt;name> was removed from offboarding."),
  including their tasks and notes. If they had already been archived, their
  access is not restored.

## **The notice period columns**

For an Approved letter whose employee is in an offboarding, **Notice Period
Start** and **End** show that offboarding's real dates. For every other letter,
Start is the day it was submitted and End is the start plus the default notice
period, and End is left **blank** when the Payroll module is not installed or
has no notice-period setting saved.

## **The detail pop-up**

![Resignation letter detail pop-up](media/resignation-detail.png)

*A letter's details, with the decision buttons at the bottom.*

Clicking a row opens a pop-up titled with the letter, with previous and next
arrows. It shows the employee (with a link to their profile), their department
and job position, the
requested date, the notice period start and end, the status, and the
description. A **Reason for Rejection** appears for a Rejected letter, and a
**Cancellation Reason** for a letter in Cancellation Requested or Cancelled.
The buttons are **Approve** and **Reject** (for `change_resignationletter`),
**Approve Cancellation** and **Reject Cancellation** when a cancellation is
pending, **Edit** (while Requested), and **Delete**.

## **Comments**

![Comments panel on a resignation letter](media/resignation-comments.png)

*The Comment button opens a side panel for the discussion on one letter.*

The **Comment** button opens a side panel titled **Comments**, with an **Add
Comments** box at the top. Each comment shows its text, a bin to delete it, a
**+** to attach files, and "By &lt;name> on &lt;name>'s resignation letter" with the
date and time. It is available to the letter's owner, the owner's reporting manager, and users with
`change_resignationletter`. Write in the box and click **Add**. Files
(`.jpg`, `.jpeg`, `.png`, `.pdf`) are added with the **+** icon on a comment
that already exists, not while writing it, and a minus icon removes one. A
comment can be deleted by its author or by `change_resignationletter`.

Who is notified of a comment: the manager when the owner comments, the owner
when the manager comments, and both when someone else (HR) comments. If the
owner comments and has no reporting manager, nobody is notified. A manager who
lacks `view_resignationletter` gets the notification but is refused on the link.

## **Other notifications**

| Event | Who is notified |
|---|---|
| Employee requests cancellation of an Approved letter | The reporting manager |
| Letter approved or rejected | The employee |
| Cancellation approved or rejected | The employee |

All of these are in-app notifications. **The module sends no automatic
emails.** The **Send Mail** button opens the general employee mail composer and
needs `employee.change_employee` or being the employee's reporting manager,
which is stricter than the button's own permission.

## **On the employee profile**

![Resignation tab on an employee's own profile](media/resignation-profile-tab.png)

*The Resignation tab on an employee's own profile.*

The employee's own profile has a **Resignation** tab when the setting is on.
**It shows only on the employee's own profile**, not to HR or to superusers
looking at someone else. With no letters it says "No records available at the
moment". It lists that employee's letters with a read-only
detail pop-up, a **Create** button (the same form, with **Save** and **Save And
Add Another**), and, in the **Options** column, **Edit** plus, for the owner, **Cancel
Request** for a Requested letter or **Request Cancellation** for an Approved
one (greyed out with a tooltip for other statuses). Send Mail and Delete show
in that column only for users with the matching permissions, so an employee
looking at their own letter sees just **Edit** and a red cross for **Cancel
Request**. The cross opens a **Cancel Request** pop-up with a "Reason for
Cancellation" box and a **Submit** button.
