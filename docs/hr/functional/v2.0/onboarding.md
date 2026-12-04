# **Onboarding**

The Onboarding module takes over once a candidate has been **shortlisted** in Recruitment. It tracks everything between the offer and the person becoming a set-up employee: a checklist of tasks grouped into stages, the offer letter, joining date and probation dates, and a short self-service portal where the new hire enters their own details. Open it from **Onboarding** in the sidebar.

::: info About these pages
Written for Horilla 2.4.0. We ran the whole flow earlier in a local test copy: a shortlisted candidate was sent the portal link, given stages and tasks, and a second candidate went through the portal and became an employee. Apart from the six portal pages, the screenshots come from a demo company, "Lakeside Works Inc.", with 35 employees, not from the 173-employee test copy. The portal pages open only from a one-time link that no screen shows (we looked again on 2 December 2026 in the candidate rows, the pipeline and the Mail Log tab), and we did not send any link from the demo workspace. So those six screenshots are from the local test copy, where the company shows as "Your Company" and the candidate is Sneha Das. Where something was read from the product code but not run, the text says so.
:::

## **What is new in 2.4.0**

If you used an older version, these are the changes you will notice first.

- **"Hired" is now "Shortlisted."** The Candidates page is titled **Shortlisted Candidates** and lists people whose recruitment stage is Shortlisted.
- **Two ways to start** (see [Start onboarding](/hr/functional/v2.0/onboarding/candidates)): send the portal link by email, or start onboarding without sending anything.
- **A new dashboard** with four KPI cards, an offer letter chart, a task panel and two charts.
- **The pipeline has a list view and a card view**, and you choose between them. The card view is drag and drop.
- **Allocations are one click away.** A row in the pipeline now has an *Allocations* icon (older guides said no button existed).
- **An Onboarding tab** appears on both the candidate's profile and the employee's profile (2.3.1).
- **The old reject section is gone** from onboarding candidates (2.3.1). Rejections are handled in Recruitment.

## **How the module is laid out**

Open **Onboarding** in the sidebar. There are three submenus:

| Submenu | What it is for | Who sees it |
|---|---|---|
| Dashboard | Progress charts | Anyone who sees the Onboarding menu |
| Candidates | The Shortlisted Candidates list | People with *view onboarding candidate* permission |
| Onboarding Tasks | The pipeline of stages and tasks | People with *view onboarding stage* permission, and anyone who manages a stage or a task |

The menu itself shows to task managers and to anyone with a recruitment or onboarding permission.

A few words are used all through the module:

- **Stage** is a step in an opening's onboarding pipeline, for example Documents or IT Setup.
- **Task** is a to-do for a candidate inside a stage, for example "Submit ID proof".
- **Stage manager** and **task manager** are the employees responsible for a stage or a task.
- **Final stage** is the last stage. Reaching it marks the person's onboarding as complete.
- **Portal** is the set of pages the candidate opens from their emailed link.

## **Pages in this chapter**

| Page | Where | What it is for |
|---|---|---|
| [Onboarding Dashboard](/hr/functional/v2.0/onboarding/dashboard) | **Onboarding → Dashboard** | Progress cards, offer letter status and charts |
| [Shortlisted Candidates](/hr/functional/v2.0/onboarding/candidates) | **Onboarding → Candidates** | Shortlisted candidates, offer letters and starting onboarding |
| [Onboarding Tasks](/hr/functional/v2.0/onboarding/tasks) | **Onboarding → Onboarding Tasks** | The pipeline of stages and tasks, and the Onboarding tab on profiles |
| [Candidate Portal](/hr/functional/v2.0/onboarding/candidate-portal) | **Link in the invitation email** | The four-step wizard where the new hire enters their details, and what it creates |
| [Frequently Asked Questions](/hr/functional/v2.0/onboarding/faq) | | Short answers to common onboarding questions |

## **Who can do what**

| Action | Needs |
|---|---|
| See the Onboarding menu | Task manager, or any recruitment or onboarding permission |
| See Shortlisted Candidates | *View onboarding candidate* |
| See the pipeline | *View onboarding stage*, or managing a stage or task |
| Add or delete stages and tasks | The matching *add* or *delete* permission, or managing that stage or opening |
| Change a task's status | Task and stage managers, and holders of the change permission (read from the product code) |
| Send the portal link | *Change candidate*, or being a stage or recruitment manager |

The portal pages need no permissions. They are protected only by the secret token in the link.
