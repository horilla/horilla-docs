# **Library**

The **Library** keeps questionnaires you want to reuse, so a new survey does not start from a blank page.

**Surveys → Library** (needs `surveys.view_survey`) keeps questionnaires you
want to reuse. It opens in card view, with a list view beside it.

![Library with a card per questionnaire](media/library-cards.png)

*The Library.*

A short line under the title explains the page: ready-made questionnaires; a
survey started from one gets a copy of its questions, which you can change before
opening; and to keep your own questionnaire here use **Save to library** on a
survey's page. The **Actions** button holds **Load standard questionnaires**.

A card or row shows the **Title**, the number of **Questions** and whether it is
**Anonymous** or **Not anonymous**; each card has a **⋮** menu with **Use**,
**Edit** and **Delete**. Click a card to open its detail pop-up with the description and the
full list of questions with their types. The pop-up is titled **Questionnaire**,
shows the title and question count, then **Description**, **Anonymous** or **Not
anonymous**, and the numbered questions (for example "Rating 1–5 · required"),
with red **previous / next** arrows at the top to move between questionnaires.

![Questionnaire detail pop-up](media/questionnaire-detail.png)

*A questionnaire's detail pop-up.*

The buttons are:

- **Use** (needs `add_survey`): opens the Create survey form already filled in
  with the questionnaire's title, description and anonymity. Saving copies its
  questions into the new survey, where they can be changed freely. Changing the
  survey never changes the library copy.
- **Edit** (`change_questionnaire`): changes only the **Title**,
  **Description** and **Anonymous** setting. Its questions are not edited here.
- **Delete** (`delete_questionnaire`). Surveys already made from it are not
  affected.

There is no **Create** button. A questionnaire is made from an existing survey:

![Save to library form](media/save-to-library-form.png)

*Save to library, from a survey's page.*

On a survey's page, **Save to library** (needs `add_questionnaire`) opens a form
with the survey's title, description and anonymity, and **Save And Add Another**
and **Save** buttons (the first looked greyed out). **Save as** chooses **A new
questionnaire**, or **Replace: &lt;title>** to put this survey's questions in place
of an existing questionnaire's. The survey must have at least one question.

That also means the way to change a questionnaire's questions is to edit them in
a survey and **Replace** the questionnaire.

## **Standard questionnaires**

Under **Actions**, **Load standard questionnaires** (needs `add_questionnaire`)
adds three ready-made questionnaires:

- **Employee Net Promoter Score (eNPS)**: anonymous. One 0 to 10 recommend
  question and two open questions.
- **Employee engagement pulse**: anonymous. Ten required agreement statements
  (clarity, tools, feedback, recognition, growth, voice, goals, workload, team,
  intent to stay) and one open question.
- **New hire check-in: the first 30 days**: **not** anonymous, so HR can follow
  up. A 1 to 5 rating, six agreement statements, a Yes / No question about
  company information and two open questions.

Loading again adds nothing that is already there, and a standard questionnaire
you changed is left as you changed it. One you deleted comes back. The same can
be done from the command line with `manage.py seed_survey_library`.

---
