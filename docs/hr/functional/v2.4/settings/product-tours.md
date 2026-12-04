# **Product Tours**

**Product Tours** are the pop-up walkthroughs that highlight parts of a screen step by step. The **Manage Tours** page is where administrators write them.

**Settings → Product Tours → Manage Tours** (`/settings/tours/`). Product tours are the pop-up walkthroughs that highlight parts of a screen step by step. This page is where administrators write them, so no code change is needed.

![Product Tours list](media/settings-manage-tours.png)

1. The search box
2. Create
3. Select with the count 98
4. The column headings
5. The row buttons Edit, Steps and Delete

The list shows every tour this company can see, 98 here over two pages. Columns: **Title**, **Key**, **Audience**, **Page**, **Trigger**, **Steps** (how many) and **Published**. You can search, sort by Title or Audience and use the Select button for bulk selection. Long values are cut with "…".

**Create a tour**

![Create Tour form](media/settings-manage-tours-form.png)

1. Title
2. Key
3. Description
4. Page
5. Match By
6. Audience
7. Trigger
8. Priority
9. Icon
10. Show Progress Bar
11. Allow Close
12. Published
13. The Save buttons

- **Title** (1) and **Key** (2) are required. The key is a short stable name such as `getting-started`, made of letters, numbers and hyphens.
- **Description** (3). Optional notes for the author.
- **Page** (4) and **Match By** (5). Where the tour applies. *URL name (exact)* wants the internal page name, for example `dashboard`; *Path starts with* wants a start of the address, for example `/employee/`. Empty means any page.
- **Audience** (6). Everyone, Admins / Superusers, Reporting managers, or Employees (non-managers).
- **Trigger** (7). *Auto-start once, then on demand* starts the tour the first time a matching person opens the page and later only from the help button. *Only from the Help launcher* never starts by itself.
- **Priority** (8). A whole number. When several tours match a page, the highest starts first.
- **Icon** (9). An ion-icon name shown in the help panel; the default is `map-outline`.
- **Show Progress Bar** (10) and **Allow Close** (11). On by default.
- **Published** (12). Off by default. A tour that is not published is a draft and nobody sees it.

We opened this form and the edit form of an existing tour and did not save either.

**Steps.** The list button **Steps** opens the steps of a tour:

![Steps of the Getting Started tour](media/settings-manage-tours-steps.png)

1. The steps table
2. Add step

Each step has an **Order**, a **Title**, a **Description**, an **Element Selector** (a CSS selector such as `#notificationIcon` for the part of the screen to highlight; empty gives a centred message), a **Position** (Top, Bottom, Left, Right or Center, no element), an **Align** (Start, Center, End) and an optional **Step Page** for tours that move across pages. Each step has Edit and Delete buttons. Changes to steps take effect for users at once if the tour is published.

**What users see** (read from the product code). People who match the audience and page see the tour start by itself (if its trigger says so) and can open or replay any matching tour from the help button in the top bar. Each person's progress (in progress, completed, skipped) is remembered, so an auto-start tour does not repeat.

**Things to know**

- Deleting a tour deletes its steps and everybody's progress on it. Delete asks for confirmation.
- Nothing stops two tours from sharing a Key or a Page. Both then match the page, so use Priority or unpublish the older one.
- The company field exists in the product code (empty means "all companies"), but the form in this workspace does not show it.

**Who can use it.** *View tour* opens the page, the list and the steps. *Add tour* is needed for Create, and, as built, also for opening the edit form. *Change tour* is needed to add, edit and delete steps, and *delete tour* for Delete. Sofia is sent back to the dashboard (checked).
