# **Recruitment**

The Recruitment module takes a hiring need from a job opening to a selected candidate. You publish an opening, collect applications on a public career page, move candidates through stages, schedule interviews, and finally either shortlist the person for onboarding or convert them to an employee. Open it from **Recruitment** in the sidebar.

::: info About these pages
Written for Horilla 2.4.0. The screenshots come from a demo company, "Lakeside Works Inc.", with 35 employees, three open job openings and 47 active candidates. A few screens that need a sent mail, a saved application or a changed setting are from an earlier test copy, and their captions say so. Where something was read from the product code and not run, the text says so.
:::

## **What is new in 2.4.0**

If you used an older version, these are the changes you will notice first.

- **Vacancy is now set per job position.** A job opening can cover several positions, each with its own number of places, and a job position can have a **headcount** that Horilla will not let you exceed.
- **A filled-places indicator** sits next to each opening in the pipeline, with a pop-up that shows the numbers for every position.
- **The opening wizard has three steps:** Recruitment, Vacancy and Pipeline. The pipeline is built (and later edited) inside the wizard, so the old Stages tab in Configuration and the *Manage Stage Order* action are gone.
- **Stage types were renamed.** *Hired* is now **Shortlisted** and *Cancelled* is now **Rejected**.
- **Rejecting a candidate moves them** into the Rejected stage automatically.
- **The candidate portal uses a password.** The candidate gets an emailed password and signs in with their email and that password. It is no longer email-only.
- **The application form asks "How did you hear about us?"** and the dashboard reports on the answers.
- **Survey questions live in templates.** Questions are no longer attached straight to a job opening; you attach a survey template instead.
- **A default probation period** (90 days) can be set once and is used to fill each candidate's probation end date.

## **How the module is laid out**

Open **Recruitment** in the sidebar. The submenus are:

| Submenu | What it is for | Who sees it |
|---|---|---|
| Dashboard | Hiring numbers and charts | Recruitment managers, stage managers, or anyone with a recruitment permission |
| Recruitment Pipeline | Move candidates between stages, one tab per opening | Managers, or *view recruitment* permission |
| Open Recruitments | The public career page | *View recruitment* permission |
| Candidates | Every candidate in one list, with their profiles | *View candidate* permission |
| Interviews | Scheduled interviews | *View interview* permission, or anyone who is an interviewer on at least one interview |
| Job Openings | Create and manage openings | *View recruitment* permission |
| Recruitment Survey | Survey templates and questions | Recruitment managers, or *view survey* permission |
| Talent Pool | Candidates kept on file for later | Managers, or *view talent pool* permission |
| Configuration | Rejection reasons and skills | Anyone with a rejection reason, recruitment or stage view permission |

A few words are used all through the module:

- **Recruitment** (or **job opening**) is one hiring drive, such as "Backend Engineers - Q4 2026".
- **Stage** is a column in the pipeline, for example Applied or Interview.
- **Recruitment manager** is an employee chosen on an opening. **Stage manager** is an employee chosen on a stage. Both can work on their own openings without needing wide permissions.

## **Pages in this chapter**

| Page | Where | What it is for |
|---|---|---|
| [Recruitment Dashboard](/hr/functional/v2.4/recruitment/dashboard) | **Recruitment → Dashboard** | Hiring figures and charts |
| [Recruitment Pipeline](/hr/functional/v2.4/recruitment/pipeline) | **Recruitment → Recruitment Pipeline** | Candidates by stage, per recruitment |
| [Job Openings](/hr/functional/v2.4/recruitment/job-openings) | **Recruitment → Job Openings** | Create and manage recruitments |
| [Open Recruitments](/hr/functional/v2.4/recruitment/open-recruitments) | **Recruitment → Open Recruitments** | The career page and the application form |
| [Candidates](/hr/functional/v2.4/recruitment/candidates) | **Recruitment → Candidates** | Everyone who has applied, and each candidate's profile |
| [Interviews](/hr/functional/v2.4/recruitment/interviews) | **Recruitment → Interviews** | Scheduling interviews |
| [Recruitment Survey](/hr/functional/v2.4/recruitment/survey) | **Recruitment → Recruitment Survey** | Question templates for applicants |
| [Talent Pool](/hr/functional/v2.4/recruitment/talent-pool) | **Recruitment → Talent Pool** | Candidates saved for later |
| [Candidate Portal](/hr/functional/v2.4/recruitment/candidate-portal) | **Settings → Recruitment → Candidate Portal** | Let candidates follow their application |
| [Recruitment Configuration](/hr/functional/v2.4/recruitment/configuration) | **Recruitment → Configuration** | Rejection reasons, skills and recruitment settings |
| [Frequently Asked Questions](/hr/functional/v2.4/recruitment/faq) | | Short answers to common recruitment questions |

## **After a candidate is shortlisted**

Moving a candidate into a **Shortlisted** stage marks them as selected. There is no separate hire button.

- The ribbon on their profile reads **Shortlisted**, and they count toward the vacancy.
- Set their joining date to have the probation end date filled in.
- Offer letter status (Not Sent, Sent, Accepted, Rejected, Joined) feeds the dashboard's Acceptance Rate.
- From here the **Onboarding** module takes over, with its portal, tasks and offer letter. See [Onboarding](/hr/functional/v2.4/onboarding).

The other route is **Convert To Employee**, which creates the employee record immediately and skips onboarding.

## **Things that happen automatically**

- **Auto-close:** a scheduled job runs every hour and closes openings whose end date is today, and takes them off the career page. It needs Horilla's scheduler process to be running. After an end date, check that the opening has closed and use **Close** if it has not.
- **Converted flag:** every five minutes Horilla marks a candidate as converted if a user with the same email already exists.
- **Notifications:** interviewers are told when they are scheduled; stage managers are told when they are added to a stage or when a candidate is dragged into their stage; staff are told when a candidate adds a note in the portal.
- **Automations:** the general Automations app can send email or notifications when a candidate is created, changed or deleted. Stage managers and recruitment managers are available as recipients.

## **Who can do what**

Most actions are allowed either by a permission or by being the right manager.

| Action | Needs |
|---|---|
| See openings, create with the wizard | *View recruitment* (and *add recruitment* from the pipeline Create button) |
| Edit, close, reopen an opening | *Change recruitment*, or being a recruitment manager of it |
| Archive or delete an opening | *Delete recruitment* |
| Add or edit a stage | *Add stage* or *change stage*, or being a manager |
| Delete a stage | *Delete stage* |
| Move candidates, send mail, convert, send invitation | *Change candidate*, or being a stage or recruitment manager |
| Add a candidate, use Resume Shortlisting | *Add candidate*, or being a manager |
| Reject a candidate | *Add rejected candidate*, or being a stage manager |
| Archive or delete a candidate | *Delete candidate* |
| View a candidate's history tab | *View history* |
| Schedule, edit or delete interviews | *Add*, *change* or *delete interview schedule*. An interviewer can edit their own. |
| Talent pools | *View*, *add*, *change* and *delete* skill zone and skill zone candidate |
| Surveys | *View*, *add*, *change* and *delete* recruitment survey and survey template |
| Candidate portal settings | *Add recruitment general setting* |
| Export candidates | *View candidate* and export access |

The career page, the application form and the survey page need no login.
