# Opportunities

Manage active sales deals through the pipeline stages, track their progress and close them, with related contacts, activities and follow-ups in one place.

## Introduction

The Opportunities module is where active sales deals are managed. It lets sales teams move deals through the pipeline stages, monitor how each deal is progressing, close deals, and manage the contacts, activities and follow-ups attached to them.

## Key Features and Functionalities

### 1. Opportunities Overview

**Purpose:** see and manage every opportunity from one centralised list.

1. Go to **Sales → Opportunities**. The page opens on the Kanban view. List, the tabular view, is on the view toolbar.
2. In List view, use the search box and filters to narrow the opportunities by criteria such as opportunity name, stage or owner.
3. Columns can be sorted, and the filters applied to the list can be customised.
4. Select opportunities with the row checkboxes to run bulk actions: **Update**, **Export** and **Bulk Delete**.

![Opportunities list view in Horilla CRM](../assets/shots/opportunities-1.png)

*Opportunities list view.*

### 2. Kanban View

**Purpose:** follow the sales pipeline visually, stage by stage.

- Each column represents a stage of the sales pipeline.
- How opportunities are categorised into stages is customised through the Kanban settings.
- Drag and drop an opportunity card from one column to another to move it to a different stage.

![Opportunities Kanban view](../assets/shots/opportunities-2.png)

*Kanban view, with one column per pipeline stage.*

#### Choosing what a card shows

- Each card shows a header, a sub title and up to **5** body fields, each with a small icon. Open the gear menu and click **Kanban Card Fields** to pick the body fields. A **Body: x / 5** counter shows how many are chosen. Fields hidden by field permissions are not offered. The choice is saved for you only, and dates and times follow your own format.
- A save with fewer fields than a card needs (a header and one more) is refused, with the reason shown in the dialog.
- Each column has a button that **folds** it. The open columns use the width it frees. Filters stay applied when you switch to another layout.
- Cards are compact, the three-dot menu sits in the corner of the card, and it stays above the cards below so the last action, such as Delete, can be clicked.

### 3. Card View

**Purpose:** scan opportunities as compact summary cards.

- Switch to Card View from the view toolbar.
- Each card shows the key details: **Name**, **Stage**, **Amount** and **Owner**.
- The same search and filter options available in List View apply here.

![Opportunities card view](../assets/shots/opportunities-3.png)

*Card view.*

### 4. Group By View

**Purpose:** organise opportunities into collapsible groups for comparison.

- Switch to Group By View from the view toolbar.
- Group opportunities by **Stage**, **Owner**, **Lead Source** or **Account**.
- Each group appears as a section that can be expanded or collapsed, making sets of deals easier to compare.

![Opportunities grouped by stage, with deals listed under Prospecting](../assets/shots/opportunities-4.png)

*Group By view.*

Pick several fields to group by. They are applied in order and saved for you, so the page opens the same way next time. Change them with the selectors on the page.

### 5. Chart View

**Purpose:** analyse opportunity data graphically.

- Switch to Chart View from the view toolbar.
- Charts summarise opportunities by stage, by source and by ownership, giving a view of pipeline health and deal distribution.

![Opportunities chart view](../assets/shots/opportunities-5.png)

*Chart view.*

### 6. Split View

**Purpose:** read opportunity details without leaving the list.

- Activate Split View from the view toolbar.
- The left panel holds the opportunity list; the right panel shows the details of the selected opportunity.
- Selecting an opportunity on the left loads its details on the right, with no page navigation.

![Opportunities split view](../assets/shots/opportunities-6.png)

*Split view: list on the left, details on the right.*

### 7. Timeline View

**Purpose:** see opportunities in chronological order.

- Switch to Timeline View from the view toolbar.
- Opportunities are ordered by creation date or activity date, which makes trends and peak periods visible.

![Opportunities timeline view](../assets/shots/opportunities-7.png)

*Timeline view.*

### 8. Creating a New Opportunity

**Purpose:** capture and store the information of a new deal.

Click **New** on the Opportunities page to open the creation form. The form offers two entry modes, and you can switch between them at any time while filling it in.

#### Multi-Step Form

1. **Step 1 – Opportunity Information:** Opportunity Owner, Opportunity Name, Account, Amount, Expected Close Date, Stage.
2. **Step 2 – Additional Information:** Probability, Lead Source, Campaign.
3. **Step 3 – Description.**
4. Use **Next** and **Previous** to move between the steps, then click **Save** to create the opportunity.

![Multi-step opportunity creation form](../assets/shots/opportunities-n-multi.png)

*Multi-step opportunity creation form.*

#### Single-Step Form

- All opportunity fields are presented on one page for quick data entry.
- Use the toggle in the form header to switch to single-step mode.
- Click **Save** to create the opportunity.

![Single-step opportunity creation form](../assets/shots/opportunities-n-single.png)

*Single-step opportunity creation form.*

### 9. Opportunity Detailed Information

**Purpose:** work with everything recorded against a single opportunity.

- Open the detail view by clicking an opportunity from any of the views above.
- Related lists cover the **Contacts** attached to the deal along with their roles, the **opportunity team** and the **opportunity splits**.
- Further sections hold **Activities**, **Cadences**, **Notes and Attachments** and **History**.
- **Add Members** on the opportunity team is required. Each member row must be complete, for example a message reads "Member Role is required for member row 2.", and an empty form shows "Add at least one member." Users who are already members are not offered in the member dropdown.
- Clicking anywhere on a Kanban card, list row or card-view item opens the opportunity. Kanban and Group By list every stage, even one with no opportunities.

Edit Details checks the opportunity the same way a normal save does. **Probability** stays read-only. Changing **Stage** refreshes Probability, and **Expected Revenue** follows Amount × Probability. An empty Amount clears Expected Revenue. The separate Edit action is not shown when Edit Details can edit the record.

![Opportunity detail view](../assets/shots/opportunities-n-detail.png)

*Opportunity detail view with related lists, activities, cadences, notes and history.*

### 10. Closing an Opportunity

**Purpose:** record the final outcome of a deal.

1. Open the opportunity's detail view and click the last pill in the progress bar.
2. A selection modal appears offering two outcomes: **Closed Won** for a successful deal and **Closed Lost** for an unsuccessful one.
3. Select the outcome to finalise the opportunity.

Each pipeline stage has a **Stage Type**: **Open**, **Closed Won** or **Closed Lost**. Stages are always ordered with the open stages first, then Closed Won, then Closed Lost. The stage funnel charts on the dashboard count every opportunity that reached a stage, show only the open stages and Closed Won, and leave lost opportunities out.

![Closing an opportunity: Closed Won or Closed Lost selection modal](../assets/shots/opportunities-n-single.png)

*Closing an opportunity as Closed Won or Closed Lost.*
