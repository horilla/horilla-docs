# **Candidates**

**Candidates** lists everyone who has applied, and opens each person's profile.

Go to **Recruitment → Candidates**. This is every candidate across every opening, with active candidates shown by default.

![Candidates list with toggle, filter, actions, create, status dots and row actions](media/candidates-list.png)

1. The list or card switch
2. Filter
3. Actions
4. Create
5. The status colour dots
6. The row action icons
7. A candidate name

The columns are Candidates, Email, Phone, Rating, Recruitment, Job Position, Hired Date and Resume. The coloured dots are **Initial, Applied, Test, Interview, Rejected and Shortlisted**. Click one to filter by that stage type. Each row has a colour strip for its stage type. The **Rating** column shows the average of the stars given by employees.

![Candidates in card view](media/candidates-card-view.png)

1. The switch
2. The status dots
3. A candidate card

Hover over the icons at the end of a row to see their names: **Resume**, **Convert To Employee**, **Add To Talent Pool**, **View Candidate Self Tracking**, **Send Invitation**, **Add To Rejected Candidates**, **Send Mail**, **Edit** and **Delete**.

## **Filter and group**

The filter panel is long on purpose.

![Candidates filter panel](media/candidates-filter-panel.png)

1. Find a filter
2. The Candidates group
3. The Recruitment group
4. Apply

You can filter by phone, hired date, country, state, gender, email, rejection status, offer status, rejection reason, recruitment, job position, department, company, recruitment managers, stage, stage managers, stage type, talent pool and dates. From 2.3.0 you can also filter by survey **Question and Response**. Group the list by Recruitment, Job Position, Hired, Country, Stage, Joining date, Probation end, Offer Letter Status, Reject reason, Talent pool or Department.

## **The Actions menu**

![Candidates Actions menu with Import, Export, Bulk mail, Create document request, Archive, Un-archive and Delete](media/candidates-actions-menu.png)

1. The Actions button
2. The menu

*Import, Export, Bulk mail, Create document request, Archive, Un-archive and Delete.*

## **Create a candidate**

Click **Create**. The form is a full page with grouped sections.

![Create candidate page with Basic Identity, Contact and Address and Personal Details](media/candidates-create-form.png)

1. The photo
2. Basic Identity
3. Contact and Address
4. Personal Details
5. Back

Basic Identity has the name, recruitment, job position, source, portfolio and resume. The job position must be one of the opening's positions. New candidates start in the opening's Initial stage, and the source is "Inside software". Resume and photo are required unless the opening says they are optional.

## **Import candidates**

Choose **Actions → Import**. This opens the **Master Data Import** wizard with *Candidates* already selected.

![Master Data Import page set to Candidates with template, upload area and field list](media/candidates-import-page.png)

1. Data to import
2. Download Template
3. The upload area
4. The field list
5. The rules for this file

1. Click **Download Template** and fill it in. The job position must already exist, and a recruitment named in the sheet that does not exist yet is created for that position.
2. Drop the CSV or Excel file (up to 10 MB). Nothing is saved yet.
3. Match your columns to Horilla's, fix anything flagged, and confirm the import.

If you leave the stage blank, Horilla uses the opening's initial stage.

## **Export candidates**

Choose **Actions → Export**.

![Export Candidates window with file name, format, field picker and export order](media/candidates-export-dialog.png)

1. File name
2. Format
3. The available fields
4. The export order list
5. Export

Type a file name, pick a format, tick the fields and drag them into the order you want. Survey answers can be exported as extra columns. You need permission to view candidates and export access.

## **Send mail**

Use the envelope icon on a row, or select several rows and choose **Actions → Bulk mail**.

![Send Mail window with recipient, subject, template, message body and attachments](media/candidates-send-mail.png)

1. To and Also send to
2. Subject
3. Template
4. Message Body
5. Attachments
6. Send Mail

Pick a template or write the message in the editor. Type `{` inside the message to insert fields such as the candidate's name. A template can be attached as a PDF, and you can add other files. Mails go out in the background, and each person gets their own personalised copy. Every mail shows up in the candidate's **Mail Log**.

![Send Mail to Multiple Candidates window](media/candidates-bulk-mail.png)

1. The same window for several candidates: the selected people
2. Subject
3. Template
4. Message Body
5. Send Mail

## **Request a document**

Choose **Actions → Create document request**, or use *Request Document* on a card.

![Request Document window with title, candidates, format, max size and description](media/candidates-document-request.png)

1. Title
2. Candidates
3. Format and Max size in MB
4. Description
5. Save

Each candidate gets a request called "Upload &lt;title>". They upload the file in the candidate portal, and you approve it or reject it with a reason from the **Documents** tab of their profile. The upload is checked against the format and size you set.

## **Reject a candidate**

Use *Add To Rejected Candidates* on a row or card.

![Rejected Candidate form with reject reason and description](media/candidates-reject-form.png)

1. Reject reason
2. Description
3. Save

You can choose one or more reasons (they are managed in [Configuration](/hr/functional/v2.4/recruitment/configuration)). The description is required. Saving **moves the candidate into the Rejected stage** and marks them rejected. To undo it, drag the candidate out of the Rejected stage or use *Remove Rejection*, which returns them to the Applied stage.

## **Add to a talent pool**

![Add to Talent Pool window with reason and talent pools](media/candidates-add-to-talent-pool.png)

1. Reason
2. Talent Pools
3. Save

A reason is required. A candidate can be in several pools but not twice in the same one. See [Talent Pool](/hr/functional/v2.4/recruitment/talent-pool).

## **Convert to employee**

Click **Convert To Employee** on a row.

![Confirmation asking whether to convert the candidate into an employee](media/candidates-convert-confirm.png)

1. The convert icon
2. The confirmation
3. Confirm

Horilla creates an employee from the candidate's name, email, phone, gender, job position, department and company, and copies their documents across. It is blocked if the candidate is archived or rejected, was already converted, or if a user with that email exists. This is a direct route that skips the onboarding portal.

## **Candidate profile**

Click a candidate's name to open their profile.

![Candidate profile About tab with personal and recruitment information](media/profile-about.png)

1. The header
2. The Actions gear
3. The tab bar
4. Personal Information
5. Recruitment Information

The ribbon in the corner shows **Shortlisted**, **Rejected** or **Archived** when it applies. The arrows next to the gear move to the previous or next candidate.

![Profile actions menu with Edit, self tracking, Send Mail, Request Document, Add to Rejected, Archive and Delete](media/profile-actions-menu.png)

1. The gear
2. Its menu

*Edit, View candidate self tracking, Send Mail, Request Document, Add to Rejected, Archive and Delete.*

The tabs are:

| Tab | What you find there |
|---|---|
| About | Date of birth, gender, address, recruitment, applied position, current stage, offer letter status and whether they are hired. |
| Resume | The resume, shown in the page. |
| Survey | The answers to the opening's survey. |
| Documents | Requested and uploaded documents, with approve and reject buttons. |
| Notes | Notes for the candidate, with attachments. |
| History | A change log with filters for model and date. |
| Rating | Each employee's star rating. |
| Mail Log | Every email sent to the candidate. |
| Scheduled Interviews | Interviews for this candidate. |
| Talent Pool | Pools the candidate belongs to. |
| Onboarding | Onboarding tasks, once there are any. |

![Resume tab showing the candidate's PDF](media/profile-resume.png)

1. The tab bar
2. The resume viewer

![Survey tab with the candidate's survey answers](media/profile-survey.png)

1. The tab bar
2. The answers

![Documents tab with a requested document](media/profile-documents.png)

1. The tab bar
2. The document requests

*with Create, view, approve, reject and delete buttons.*

![Notes tab with a note from the recruiter](media/profile-notes.png)

1. The tab bar
2. The notes

In **Notes** you can attach files. A note can be marked as visible to the candidate, and then it appears in their portal.

![History tab with an activity log](media/profile-history.png)

1. The tab bar
2. The activity history

The History tab needs the *view history* permission.

![Rating tab listing each employee's stars](media/profile-rating.png)

1. The tab bar
2. Each employee's rating

Each employee can rate a candidate once, from 0 to 5 stars. The list and the Rating tab show the average.

![Mail Log tab listing emails sent to the candidate](media/profile-mail-log.png)

1. The tab bar
2. The sent mails with their status

*Earlier test copy: no mail has been sent from the demo, so the Mail Log tab is empty for every candidate there.*

![Scheduled Interviews tab on a candidate profile](media/profile-interviews.png)

1. The tab bar
2. The interviews for this candidate

*with Add, Edit and Delete.*

![Talent Pool tab showing the pools a candidate belongs to](media/profile-talent-pool.png)

1. The tab bar
2. The pools with their reason

![Onboarding tab with no tasks yet](media/profile-onboarding.png)

1. The tab bar
2. The onboarding tasks area

*empty until tasks are assigned.*
