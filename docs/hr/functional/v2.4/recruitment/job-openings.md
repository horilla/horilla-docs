# **Job Openings**

**Job Openings** is where you create and manage recruitments.

Go to **Recruitment → Job Openings**. This list shows every opening; closed and archived ones are hidden until you change the filter.

![Job openings list with search, filter, create, vacancy columns and row actions](media/jobs-list.png)

1. Search, Filter and Create
2. The Vaccancy and Total Hires columns
3. The row Actions
4. The Open / Closed colour legend

The columns are Recruitment, Managers, Open Positions, Vacancy, Total Hires, Start Date, End Date and Status. **Total Hires** reads like "1 Hired of 13 Candidates". It counts candidates who are in a Shortlisted stage. The label "Vaccancy" is spelt that way in the product. Click a row to see its details in a pop-up.

The icons in the **Actions** column are, from left to right:

| Icon | What it does |
|---|---|
| Share Link | Copies the public application link for this opening and shows "Link copied". Use it on your website or in a message. |
| Duplicate | Opens the wizard filled with the same details so you can adjust and save a copy. |
| Archive | Hides the opening without deleting it. Candidates and history stay. |
| Close | Marks the opening as closed. Closed openings leave the career page and the pipeline. |
| Edit | Opens the same three-step wizard. |
| Delete | Removes the opening. Horilla refuses if candidates are attached; archive it instead. |

Filtering works like everywhere else in Horilla. The filter panel offers Recruitment, Managers, Company, Closed, Published, Start Date From, Till End Date and Active, and an **Advanced** option for your own conditions.

## **Create an opening**

Click **Create**. The *Add Recruitment* window has three steps and nothing is saved until the last one.

**Step 1: Recruitment.**

![Add Recruitment step 1 with title, description, managers, dates, survey templates, skills and toggles](media/wizard-step1.png)

1. Title
2. Description
3. Managers
4. Start Date
5. End Date
6. Survey Templates
7. Skills
8. The three switches
9. Next

| Field | Notes |
|---|---|
| Title | Required. Up to 50 characters. |
| Description | Required. A rich-text editor. This is what applicants read on the career page. |
| Managers | Required. The recruitment managers for this opening. |
| Start Date / End Date | Start is required and defaults to today. The end date cannot be before the start date. |
| Survey Templates | Optional. Pick one or more templates; applicants answer them after applying. |
| Skills | Optional. Used to rank resumes in Resume Shortlisting. You can create a new skill from here. |
| Publish | On by default. A published opening that is not closed or archived appears on the career page. Publishing needs a total vacancy above zero. |
| Optional Profile Image? / Optional Resume? | Off by default, which makes both compulsory on the application form. Turn them on for walk-in drives or roles where a CV is not expected. |

If the LinkedIn integration is switched on, two more fields appear: **Post on LinkedIn** and the **LinkedIn Account** to use (see [Configuration and settings](/hr/functional/v2.4/recruitment/configuration)).

**Step 2: Vacancy.** Add one line for each job position you are hiring for and enter how many people you need.

![Vacancy step with two job position lines, a total and a headcount tooltip](media/wizard-step2-vacancy.png)

1. Job position
2. Vacancy
3. Add Line
4. Total Vacancy
5. Next

*Hover over a vacancy box to see the headcount tooltip.*

- A job position can appear on only one line, and you need at least one line.
- Leave the vacancy empty and it shows as "Not Specified" and adds zero.
- The total of all lines becomes the opening's vacancy.
- The table also shows **Total Applied** and **Selected** for each position, which become useful when you edit a live opening.

**Headcount.** A job position can have a headcount set on it. If it does, Horilla will not let the open vacancies go past the free places. The free places are the headcount, less the active employees already in that position, less the vacancies on other open openings for it. Hover over the vacancy box to see the working. On the earlier test copy, where a position had a headcount, it read *Headcount 28 · In Position 20 · Already Open 0 → Free 8*. A position with no headcount, such as every position in the demo, shows *No Headcount Set: No Limit*, as in the screenshot below.

![Vacancy step showing the headcount tooltip beside the vacancy box](media/wizard-step2-headcount-tooltip.png)

1. The headcount tooltip
2. Here for a position with no headcount, and the hint above the table

If you ask for more than the free places, the step shows an error and Next will not continue.

![Vacancy step with the headcount error message](media/wizard-step2-headcount-limit.png)

1. The job position
2. The vacancy entered
3. The error text: "Vacancy (3) For Backend Engineer Is More Than The 0 Still Free. Headcount Less The People Already In It And The Vacancies Already Open." (earlier test copy, where the position had a headcount).

A position with no headcount has no limit. Headcount is set on the job position itself.

**Step 3: Pipeline.** Choose the stages candidates will move through.

![Pipeline step showing the default pipeline choice and stage list](media/wizard-step3-pipeline.png)

1. Default pipeline
2. Custom pipeline
3. The stage list
4. The link to create a custom pipeline
5. Save

- **Default pipeline** gives one stage for every stage type: Applied, Initial, Test, Interview, Shortlisted and Rejected Candidates.
- **Custom pipeline** lets you build your own.

![Custom pipeline builder with drag handles, stage names, types and an Add stage button](media/wizard-step3-custom.png)

1. Drag handle
2. Stage name
3. Stage type
4. Remove button
5. Add stage
6. Reset to default
7. Save

Drag a stage by its handle to reorder it, rename it, change its type, or remove it. These rules apply:

- Every stage needs a name, up to 50 characters, and names cannot repeat.
- Use at most 30 stages.
- **Applied, Shortlisted and Rejected can each be used only once** in a pipeline, and the pipeline must have an Applied stage.
- A stage that still has candidates cannot be deleted. Move the candidates first.

Click **Save** to create the opening. Horilla takes you to its pipeline.

## **Edit, close, archive and delete**

Edit opens the same three steps, with the pipeline builder starting from the stages you already have. Use it to rename stages, change their order or add new ones. **Close** and **Archive** can be reversed (the icon changes to *Reopen* or *Un-archive*). **Delete** cannot be reversed.
