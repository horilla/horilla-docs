# Leads

Capture, track and convert potential customers into opportunities from a single centralised module.

## Introduction

The Leads module helps sales teams capture, track and convert potential customers into opportunities. It centralises lead data, monitors how each lead progresses through the sales stages, and supports timely follow-ups so that no prospect is lost between contact and conversion.

## Key Features and Functionalities

### 1. Leads Overview

**Purpose:** view and manage every lead recorded in the system from one list.

1. Go to **Sales → Leads**. The page opens on the Kanban view. List, the tabular view, is on the view toolbar.
2. In List view, use the search box and filters to narrow the leads by criteria such as lead name or lead source.
3. Columns are sortable, and the filters applied to the list can be customised.
4. Select leads with the row checkboxes to run bulk actions: **Update**, **Export** and **Bulk Delete**.

![Leads list view in Horilla CRM](../assets/shots/leads-1.png)

*Leads list view.*

### 2. Kanban View

**Purpose:** follow lead progress visually across the sales stages.

- Each column represents a stage of the sales pipeline. Which stages appear, and how leads are categorised into them, is controlled by the Kanban settings.
- Drag and drop a lead card from one column to another to move the lead to a different stage. A message shows the old and the new value. Every stage is listed, even one with no leads.
- The converted stage is shown as a read-only **Converted** column with the number of converted leads and a **View Converted Leads** button. Dropping a card on **Converted** opens the conversion screen. Dropping it on **Lost** opens a **Lost Reason Is Required** dialog, and the card moves only after you save a reason.
- Clicking anywhere on a card, list row or card-view item opens the record. Links, buttons and the card menu keep their own action.

![Leads Kanban view](../assets/shots/leads-2.png)

*Kanban view, with one column per lead stage.*

#### Choosing what a card shows

- Each card shows a header, a sub title and up to **5** body fields, each with a small icon. Open the gear menu and click **Kanban Card Fields** to pick the body fields. A **Body: x / 5** counter shows how many are chosen. Fields hidden by field permissions are not offered. The choice is saved for you only, and dates and times follow your own format.
- A save with fewer fields than a card needs (a header and one more) is refused, with the reason shown in the dialog.
- Each column has a button that **folds** it. The open columns use the width it frees. Filters stay applied when you switch to another layout.
- Cards are compact, the three-dot menu sits in the corner of the card, and it stays above the cards below so the last action, such as Delete, can be clicked.

### 3. Card View

**Purpose:** scan leads as compact summary cards.

- Switch to Card View from the view toolbar.
- Each card shows the key lead details: **Name**, **Lead Source**, **Stage** and **Lead Owner**.
- The same search and filter options available in List View apply here.

![Leads card view](../assets/shots/leads-3.png)

*Card view.*

### 4. Group By View

**Purpose:** organise leads into collapsible groups for comparison.

- Switch to Group By View from the view toolbar.
- Group leads by **Lead Stage**, **Lead Source**, **Lead Owner** or **Industry**.
- Each group can be expanded or collapsed, making it easier to compare sets of leads.
- Every lead status is listed as a group, even one with no leads.

![Leads grouped view](../assets/shots/leads-4.png)

*Group By view.*

Pick several fields to group by. They are applied in order and saved for you, so the page opens the same way next time. Change them with the selectors on the page.

### 5. Chart View

**Purpose:** analyse lead data graphically.

- Switch to Chart View from the view toolbar.
- Charts summarise leads by stage, by source and by ownership.

![Leads chart view](../assets/shots/leads-5.png)

*Chart view.*

### 6. Split View

**Purpose:** read lead details without leaving the list.

- Activate Split View from the view toolbar.
- The left panel holds the lead list; the right panel shows the details of the selected lead.
- Clicking a lead in the left panel loads its details on the right, so you stay on the same page.

![Leads split view](../assets/shots/leads-6.png)

*Split view: list on the left, details on the right.*

### 7. Timeline View

**Purpose:** see leads in chronological order.

- Switch to Timeline View from the view toolbar.
- Leads are ordered by creation date or by activity date.

![Leads timeline view](../assets/shots/leads-7.png)

*Timeline view.*

### 8. Creating a New Lead

**Purpose:** capture and store the information of a new lead.

Click **New** on the Leads page to open the lead creation form. **Title** is required. The other lead fields can be left blank. The form offers two entry modes, and you can switch between them at any time while filling it in.

#### Multi-Step Form

1. **Step 1 – Basic Information:** Lead Owner, Name, Email, Lead Source, Industry.
2. **Step 2 – Company Details:** Title, Contact Number, Lead Currency.
3. **Step 3 – Location.**
4. **Step 4 – Requirements.**
5. Use **Next** and **Previous** to move between the steps, then click **Save** to create the lead.

![Multi-step lead creation form](../assets/shots/leads-n-multi.png)

*Multi-step lead creation form.*

#### Single-Step Form

- All lead fields are presented on one page for quick data entry.
- Use the toggle in the form header to switch to single-step mode.
- Click **Save** to create the lead.

![Single-step lead creation form](../assets/shots/leads-n-single.png)

*Single-step lead creation form.*

### 9. Lead Detailed Information

**Purpose:** work with everything recorded against a single lead.

- Open the detail view by clicking a lead from any of the views above.
- The detail view brings together related lists, **Activities**, **Notes and Attachments** and **History**. Notes and files are a stream: write in the box at the top, edit a note in place, and pin an entry. **All**, **Notes** and **Files** filter the stream.
- Lead conversion, or marking the lead as lost, can be started from the **Closed** pill at the end of the progress bar on this page.
- A converted lead is read-only. Its **Related Lists** tab still shows, but nothing in it can be changed. It cannot be enrolled in or removed from a cadence, and it cannot be merged as a duplicate.

![Lead detail view](../assets/shots/leads-n-detail.png)

*Lead detail view with related lists, activities, notes, attachments and history.*

### 10. Lead Conversion Process

**Purpose:** turn a qualified lead into an Account, a Contact and an Opportunity.

#### Starting the conversion

- **From the Detail View:** open the lead, then click **Closed**, the last pill in the progress bar. The **Select Closed Stage** dialog asks whether the lead is converted or **Lost**. Choose the conversion to continue with the form below. Choose **Lost** and enter a **Lost reason** to mark the lead as lost. The reasons are a list kept for your company under Settings → Lead → Lost Reasons.
- **From the Actions menu:** in List, Card, Kanban or Group By view, click **Actions** on the lead and choose **Convert**.

#### Conversion form

1. Choose which records to create: **Account**, **Contact**, **Opportunity**.
2. Provide the required details: **Account Name**, **Contact First Name** and **Last Name**, and **Opportunity Name**.
3. Click **Convert** to complete the process.
4. A window titled **Your lead has been converted** shows the new account, contact and opportunity. Conversion does not start an approval.

![Lead conversion form](../assets/shots/leads-n-convert.png)

*Lead conversion form.*

### 11. Current behaviour

- **Edit Details** on the lead checks the form the same way a normal save does. A rejected value is shown under that field, and the record is not saved. The separate Edit action is not shown when Edit Details can edit the record.
- List views include **Oldest First**. Group By supports the same bulk actions as the list, and **Expand All** opens the groups in view, then continues as you scroll.
- Long titles are shortened in the header, the breadcrumb and list cells. Field help is an info icon.
- Yes/no fields in inline edit are a two-segment control. File fields stay on the form.
- A [Product Tour](/crm/functional/v1.0/mysettings/product-tours) covers the Leads list and the lead detail. A step is skipped when its target is missing, and a table step is skipped on an empty list.
- Converted leads are listed in the **Converted Lead** view, which opens as a list and has a **Link Records** action. Both **Contact** and **Opportunity** are required to link records. On a contact or opportunity, **Link Leads** opens a similar dialog.
- The **Email to Record** form requires **Incoming Mail**, **Create As**, **Keywords** and **Owner**. Every address in **Accept Emails From**, which stays optional, must be a valid email address.
- A condition of an assignment rule needs **Assign To Users** or **Assign To Roles**, whichever its type asks for.
- An assignment rule leaves out a user who is unavailable. The lead is offered to someone still available in that rule.
- **List Fields**, **Split View Fields** and **Kanban Card Fields** in the gear menu open the same field picker. Each view needs a minimum: 1 field for the list, 2 for a card, 5 for the split view. Removing every field is refused, so the list can no longer break.
- List filters offer **Not Equals** (a choice or relation field excludes every selected value) and can filter on many-to-many fields. Long multi-select values fold into a “+n” pill. Lead Stage options show even for users with view-own access only.
- A converted lead can be created from a booking: when someone outside the company books a meeting, a lead is created for them if none exists.
- Create forms can be trimmed by a [form layout](/crm/functional/v1.0/settings/field-management), and extra fields come from custom fields and field requirements for this company.
