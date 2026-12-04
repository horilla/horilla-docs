# **Surveys**

**Surveys** is the list of every survey. From here you search, filter, create, edit and delete surveys.

**Surveys → Surveys** (needs `surveys.view_survey`) is the list of every survey.
The page is titled **Surveys** (the breadcrumb reads Surveys › All Surveys). It
opens in list view; the two buttons next to the search box switch between
**list** and **card** view, and **Filter** and **Create** sit beside them.

![Surveys list with status, audience and answered columns](media/surveys-list.png)

*The Surveys list.*

| Column | What it shows |
|---|---|
| **Title** | The survey's title. |
| **Status** | A coloured pill: **Draft** (grey), **Open** (blue) or **Closed** (red). |
| **Audience** | "All employees", the department or job position names, or "N employees" for a hand-picked list (written "1 employees" even for one). |
| **Invited** | How many invitations exist. This is 0 until the survey is first opened. |
| **Answered** | "answered / invited (rate %)", or a dash if nobody is invited yet. |
| **Closes at** | The closing date, or a dash. |

Each row has a coloured stripe on its left matching its status, and a checkbox;
ticking rows shows a **Select (n)** button above the list (read from the product code; we did not run it). The **Actions**
column header has a small settings button for the columns.

Click any row to open the survey's page. The row buttons are **Open**, **Edit**
(`change_survey`) and **Delete** (`delete_survey`). The **Open / Draft / Closed**
keys under the list filter it by status when clicked.

![Surveys in card view](media/surveys-card-view.png)

*The card view.*

The card view shows one card per survey, with a coloured stripe for its status
and the lines **Audience**, **Answered** and **Closes at**. Each card has a **⋮**
menu with the same **Open**, **Edit** and **Delete**, and clicking the card opens
the survey.

**Search and filter.** The search box finds by title. **Filter** opens a **Filter
Surveys** panel on the right with a **Find a filter** box, then **Status**,
**Audience**, **Anonymous** (a dropdown that reads "Unknown" until you choose),
**Closes from** and **Closes till**, and a collapsible **Group By** section that
groups the list by Status, Audience or Created by. **Clear all** and **Apply** are
at the bottom. The list can also be sorted by Title, Status and Closes at (the
arrows in the column headers).

![Filter Surveys panel](media/surveys-filter-panel.png)

*The filter panel.*

## **Creating a survey**

Click **Create** (needs `surveys.add_survey`).

![Create survey form](media/create-survey-form.png)

*The Create survey form.*

| Field | Notes |
|---|---|
| **Start from** | **Blank survey**, or a questionnaire from the Library, which copies its questions into the new survey. It only appears when the library has at least one questionnaire, and only when creating. |
| **Title** | Required, up to 150 characters. |
| **Description** | Optional. Employees see it above the questions and in the e-mail. |
| **Anonymous** | On by default. See [Anonymous surveys](/hr/functional/v2.0/surveys/answering#anonymous-surveys). |
| **Audience** | **All employees**, **Departments**, **Job positions** or **Selected employees**. |
| **Departments / Job positions / Employees** | Only the field for the chosen audience is shown, and you must choose at least one. Whatever is left in the other two is discarded on save. |
| **Managers** | Employees who can see the results and send reminders without the module permission. |
| **Opens at / Closes at** | Optional date and time. The closing time must be after the opening time. |

**Start from**, **Anonymous** and **Managers** each have a small **i** icon that
shows their help text. **Anonymous** is a switch, shown beside **Audience**, and
**Opens at / Closes at** are date-and-time pickers. The form has a **Save**
button and a **Save And Add Another** button; the second looked greyed out in
the screenshot, and after **Save** the new survey's page opens.

After saving, you land on the new survey's page. The message says "Survey
created - now add its questions", or, when started from the library, "check its
questions".

**Edit** opens the same form without the **Start from** field and with only a
**Save** button, and needs `surveys.change_survey`. Choosing **Selected
employees** shows an **Employees** field (with the chosen people as red tags)
between **Audience** and **Managers**.
