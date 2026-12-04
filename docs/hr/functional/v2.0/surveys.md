# **Surveys**

The Surveys module lets HR ask employees questions and see the answers charted. You build a questionnaire, choose who gets it, open it, and every person in the audience receives a **personal link** that works without logging in. Answers are saved as people type, and can be anonymous while HR still sees who has answered. Open it from **Surveys** in the sidebar.

::: info About these pages
Written for Horilla 2.4.0. The screenshots come from a demo company, "Lakeside Works Inc.", where we built an Open, a Draft and a Closed survey, collected answers from several employees and loaded the three standard questionnaires. Almost every screen was checked in the running app and against the product code. The **Select (n)** bulk button on the Surveys list was read from the product code and not run, and the text says so. The screenshots are full-page captures without numbered markers.
:::

## **What is new in 2.4.0**

- **Surveys is its own module** in the sidebar, with three submenus: **Dashboard**, **Surveys** and **Library**. It is not the survey feature inside Recruitment.
- **Personal links.** Every person in the audience gets a link that works without logging in.
- **Anonymous surveys.** Answers can be stored without the employee, while HR still sees who has answered.
- **Ten question types**, results charted per question, and a CSV export.
- **A library** of reusable questionnaires, with three standard ones: eNPS, an engagement pulse and a new-hire check-in.

## **How the module is laid out**

**Surveys** appears in the sidebar between **Offboarding** and **Performance**. The menu is shown to anyone with a permission on the module, and to any employee who is named as a manager of at least one survey.

| Submenu | What it opens |
|---|---|
| **Dashboard** | The Survey Dashboard |
| **Surveys** | The list of every survey, and each survey's own page |
| **Library** | Reusable questionnaires |

::: info Not the Recruitment survey
Surveys is separate from the survey forms that applicants answer inside the Recruitment module. For those, see [Recruitment](/hr/functional/v2.0/recruitment).
:::

## **Pages in this chapter**

| Page | Where | What it is for |
|---|---|---|
| [Survey Dashboard](/hr/functional/v2.0/surveys/dashboard) | **Surveys → Dashboard** | Company-wide survey figures and charts |
| [Surveys](/hr/functional/v2.0/surveys/all-surveys) | **Surveys → Surveys** | The list of every survey, and creating a new one |
| [A Survey's Page](/hr/functional/v2.0/surveys/survey-page) | **Surveys → Surveys → a survey** | Questions, audience and results of one survey |
| [Opening, Reminding and Closing](/hr/functional/v2.0/surveys/open-remind-close) | **A survey's page → Open and send, Remind, Close, Reopen** | Sending a survey, nudging people and stopping answers |
| [How an Employee Answers](/hr/functional/v2.0/surveys/answering) | **The personal link, no login** | What employees see, autosave, and how anonymity works |
| [Library](/hr/functional/v2.0/surveys/library) | **Surveys → Library** | Reusable questionnaires and the three standard ones |

## **Good to know**

These behaviours are as the product works today.

- **Nothing closes a survey by itself.** After **Closes at** the status still reads **Open**, the personal link says "This survey is not open right now", and **Remind** is refused until a manager clicks **Close**.
- **Invitations go out when you click Open and send**, even if **Opens at** is in the future.
- **Sent is stamped even when nothing was delivered.** An employee without a user account gets no Horilla notification, one without an e-mail address gets no mail, and without a mail server only the notification is sent. The invitation still shows as sent.
- **The personal link is a credential.** Anyone who has it can answer as that employee, and there is no button to re-send or revoke it.
- **To invite people who joined the audience later**, close the survey and reopen it. **Remind** only reaches people who already have an invitation, so the hint on the Audience tab of a draft survey is misleading.
- **Managers are not notified** that they were named. A manager without module permission reaches the survey only through its link.
- **Switching Anonymous on an open survey is not blocked.** Responses already submitted anonymously stay unlinked, so a later CSV shows blank Employee and Department cells for them.

## **Permissions, in short**

- **The Surveys menu**: any permission on the module, or being a manager of at
  least one survey.
- **Dashboard, Surveys list, Library**: `surveys.view_survey`.
- **Create a survey**: `add_survey`. **Edit it**: `change_survey`. **Delete it**:
  `delete_survey`.
- **Open a survey's page**: `view_survey`, or being one of its managers.
- **Add, edit, reorder and delete questions; Open, Remind, Close, Reopen**:
  `change_survey`, or being one of the survey's managers.
- **See the Results tab and export**: `view_surveyresponse`, or being one of the
  survey's managers.
- **Save a survey to the library, load the standard questionnaires**:
  `add_questionnaire`. **Edit a questionnaire**: `change_questionnaire`.
  **Delete one**: `delete_questionnaire`.
- **Answering** needs no permission and no login, only the personal link.

A manager who has no module permission can run their own survey (see results,
remind, change questions, open and close it), but can't see the Surveys list or
the Library, and reaches the survey's page through its link.

Permissions are assigned in the Roles / Permissions settings, where this app is
listed as **Surveys**.
