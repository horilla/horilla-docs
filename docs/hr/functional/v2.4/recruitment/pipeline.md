# **Recruitment Pipeline**

The **Recruitment Pipeline** shows each opening's candidates by stage, one tab per opening.

Go to **Recruitment → Recruitment Pipeline**. There is one tab per open job opening.

![Pipeline in card view with tabs, vacancy indicator, Actions, Add and stage columns](media/pipeline-card-view.png)

1. The opening tabs
2. The filled-places indicator
3. Actions
4. Add
5. The card or list switch
6. A stage column header
7. A candidate card

The default view is cards, one column per stage. The switch at the top right changes to the list view, and Horilla remembers your choice.

## **Stage types**

Each stage has a type, and the type decides how candidates in it are treated.

| Type | Meaning |
|---|---|
| Initial | A general early-screening stage. |
| Applied | Where candidates who apply on the career page land. Only one per pipeline. |
| Test | A skills test or assessment stage. |
| Interview | An interview stage. |
| Shortlisted | The candidate is selected. This counts toward the vacancy and flags them as hired. Only one per pipeline. |
| Rejected | The candidate is rejected. Only one per pipeline. |

A new opening gets an Applied stage and an Initial stage straight away, and the default pipeline fills in the rest.

## **Filled places**

The pill beside the opening title shows places filled, for example **1 / 2 Filled**. Hover over it to see the details.

![Vacancy details pop-up with places left, selected and a per-position table](media/pipeline-vacancy-popover.png)

1. The indicator
2. The places-left badge
3. The Selected, Positions Filled and Places Left boxes
4. The table by job position

The table lists, for each job position, the Vacancy, how many Applied, how many Selected and how many are Left. If more candidates are shortlisted than there are places, a red **Over Selected** badge appears. It is a warning only; Horilla does not block you. Dropping a candidate into Shortlisted when every place is already taken shows a **Vacancy is filled** message.

## **Actions for the whole opening**

Click **Actions** above the stage columns.

![Pipeline Actions menu with Add Stage, Edit, Resume Shortlisting, Close and Delete](media/pipeline-actions-menu.png)

1. The Actions button
2. Its menu

*Add Stage, Edit, Resume Shortlisting, Close and Delete.*

- **Add Stage** adds a column. Enter a title, choose the **Stage Managers** and the **Stage Type**.
- **Edit** opens the opening in the wizard.
- **Resume Shortlisting** ranks uploaded resumes against the opening's skills (see below).
- **Close** and **Delete** act on the whole opening. Horilla asks you to confirm before closing or reopening.

![Add Stage window with title, stage managers and stage type](media/pipeline-add-stage.png)

1. Title
2. Stage Managers
3. Stage Type
4. Save

*Save And Add Another keeps the window open.*

Each stage column also has a three-dot menu.

![Stage menu with Add Candidate, Edit, Bulk Mail and Delete](media/pipeline-stage-menu.png)

1. The stage menu button
2. Its options

*Add Candidate, Edit, Bulk Mail and Delete.*

## **Add a candidate by hand**

Click **Add** (or *Add Candidate* in a stage menu).

![Add Candidate window with profile, resume, name, email, mobile, gender, stage and job position](media/pipeline-add-candidate.png)

1. Profile and Resume uploads
2. Name and Email
3. Mobile and Gender
4. Stage and Job Position
5. Save

The profile photo accepts JPG or PNG and the resume must be a PDF. Both can be skipped only if the opening's *Optional* switches are on. The job position must be one of the positions on the opening.

## **Move candidates**

In card view, drag a card to another column. In list view, each row has a **Stage** drop-down.

![Pipeline in list view with a collapsible section for each stage](media/pipeline-list-view.png)

1. The list switch
2. A stage section
3. The Stage drop-down
4. The row action icons
5. The section's Actions menu

The list columns include Name, Email, Stage, Rating, Hired Date, Scheduled Interview, Job Position and Contact, with ten rows per page. Select rows to change their stage in bulk. You can move a candidate only if you have permission to change candidates, or you manage the opening or their current stage.

## **What a candidate card can do**

Open the three-dot menu on a card.

![Candidate card menu with interview, mail, talent pool, document and reject options](media/pipeline-card-menu.png)

1. The card menu button
2. The menu

*Schedule Interview, Send Mail, Add to Talent Pool, View candidate self tracking, Request Document, Add to Rejected, View Note, Resume, Archive and Delete.*

In list view the row icons cover the main ones: schedule an interview, send mail, add to talent pool, reject, request a document and open the resume.

## **Search and filter**

Search covers the recruitment, candidate, stage, job position, company and recruitment managers. The filter panel has an opening group (Managers, Company, Closed, Published) and a stage and candidate group (Stage, Stage Managers, Stage Type, Job Position, Department, Rejection Reason, Country, Gender, State, Offer Status, Rating and more).

![Pipeline filter panel with recruitment, advanced and stage groups](media/pipeline-filter-panel.png)

1. The Recruitment group
2. Advanced filters
3. The Stage group
4. Apply

## **Resume Shortlisting**

This is for a pile of resumes before anyone has applied. Choose **Actions → Resume Shortlisting**, then click **Upload** and pick PDF files.

![Upload Resumes window with an Upload button, a counter and the list of uploaded resumes with scores](media/pipeline-resume-shortlisting-empty.png)

1. Upload
2. The resumes counter
3. The list of uploaded resumes with their score and actions

*The Account Executive opening on the demo already has six resumes uploaded. Each scores 4 against the opening's skills. Three show a red person icon and three a green tick; the ticked file names match candidates who are already in the pipeline (Derek Sutton, Fatima Rahman and Wes Garrison). The red trash icon removes a resume.*

Horilla reads each PDF, looks for the opening's **Skills** in the text and ranks the resumes by how many it finds. Scanned (image-only) PDFs cannot be read and are flagged. Choose **Create candidate** on a resume to open the application form pre-filled with the name, email, phone and address Horilla found. The result is kept for a short time and refreshes when you change the opening's skills. Add skills to the opening first, otherwise there is nothing to rank against.
