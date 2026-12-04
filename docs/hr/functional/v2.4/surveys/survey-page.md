# **A Survey's Page**

Each survey has its own page with three tabs: **Questions**, **Audience** and **Results**.

Click a survey to open its page.

![A survey's page on the Questions tab](media/survey-page.png)

*A survey's page, on the Questions tab.*

The breadcrumb reads Surveys › All Surveys › Survey Details. At the top is the
title with a **Back** arrow, then the status pill, the
audience, an **Anonymous** chip if it is anonymous, the closing time and the
description. Below are three tabs, each with a red count in front of its name: **Questions**
(how many questions), **Audience** (invited) and **Results** (answered). **Results** only appears for people who
may see results.

The buttons at the top right depend on the survey's status and need permission
to manage it (`change_survey` or being one of its managers):

| Status | Buttons |
|---|---|
| **Draft** | **Edit**, **Save to library**, **Open and send** |
| **Open** | **Edit**, **Save to library**, **Remind**, **Close** |
| **Closed** | **Edit**, **Save to library**, **Reopen** |

**Save to library** also needs `surveys.add_questionnaire`.

## **Questions tab**

Each question is a row with its number, text, then the type and a red
"required" mark (for example "Agreement scale · required") and, for choice
questions, its options. A manager sees a drag handle on the left,
and **Edit** and **Delete** on the right. Drag the handle to reorder; the new
order is saved at once and employees see the questions in that order.

Click **Add question** to create one. The form has **Save** and a greyed-out
**Save And Add Another**.

![Add question form](media/add-question-form.png)

*The Add question form.*

| Field | Notes |
|---|---|
| **Question** | The text shown to the employee. |
| **Type** | See the table below. A new question starts as **Single choice**. |
| **Required** | A switch, off by default. The employee can't submit without answering. |
| **Options** | One option per line, at least two, all different (the box reads "One option per line, at least two"). Used only by **Single choice** and **Multiple choice**; for every other type the options are ignored and cleared. |

The question types:

| Type | What the employee sees | In the results |
|---|---|---|
| **Short text** | A one-line box, up to 500 characters. | Listed as text. |
| **Long text** | A larger box, up to 4000 characters. | Listed as text. |
| **Single choice** | One of your options. | Donut chart (bars when there are more than six options). |
| **Multiple choice** | Any number of your options. | Bar chart. |
| **Rating 1–5** | Buttons 1 to 5. | Bar chart and the average. |
| **Scale 0–10 (NPS)** | Buttons 0 to 10. | Bar chart, the average, and the **NPS** score. |
| **Agreement scale** | Strongly disagree to Strongly agree (1 to 5). | Bar chart and the average. |
| **Yes / No** | Two buttons. | Donut chart. |
| **Number** | A number box (decimals allowed). | Listed, with average, minimum and maximum. |
| **Date** | A date picker. | Listed as text. |

**Deleting a question.** In a **Draft** survey a question can always be deleted.
Once the survey has been opened, a question that already has answers can't be
deleted ("close the survey instead"). Questions without answers can be.

## **Audience tab**

![Audience tab with the invited employees](media/survey-audience-tab.png)

*The Audience tab.*

Three cards show the **Audience** rule (and how many active employees match it
right now), the number **Invited**, and **Answered**. Below is the list of
invitations:

| Column | What it shows |
|---|---|
| **Employee** | Name and photo. |
| **Department** | The employee's department. |
| **Status** | **Invited** (grey, nothing answered yet), **Started** (amber, some answers saved) or **Submitted** (green). |
| **Invited** | When the invitation was sent. |
| **Reminded** | When the last reminder was sent. |
| **Answered** | When it was submitted. |

On a draft survey the tab says invitations are created when the survey is
opened. When people haven't answered yet, it shows how many.

This list is also where **anonymity** is visible: even on an anonymous survey,
HR can see who has answered, but not what they answered.

## **Results tab**

![Results tab with a chart per question](media/survey-results-tab.png)

*The Results tab.*

Needs `surveys.view_surveyresponse`, or being a manager of the survey.

The top shows the number of **responses** and the **response rate** (for
example "1 responses · response rate 100%") (submitted
invitations divided by all invitations). Only **submitted** responses are
counted; drafts are not. Each question gets its own card with how many people
answered it:

- Choice, Yes / No, Rating, Agreement and NPS questions get a chart.
- **NPS** questions also show the score (promoters minus detractors, as a
  percentage), with the counts of **promoters** (9 to 10), **passives** (7 to 8)
  and **detractors** (0 to 6). NPS bars are coloured red, amber and green
  accordingly.
- Rating, Agreement and NPS also show the **Average**; Number shows the
  average, minimum and maximum.
- Text, Number and Date answers are listed.

Blank answers are skipped. On a **non-anonymous** survey a **department**
dropdown narrows the results to one department. On an anonymous survey there is
no such filter ("results cannot be filtered by employee or department").

**Export CSV** downloads the responses: a row per submission with the
submission time and one column per question, with agreement and Yes / No
answers written in words. A non-anonymous survey also has **Employee** and
**Department** columns.
