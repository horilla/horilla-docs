# **How an Employee Answers**

Employees answer from a personal link that needs no login. This page shows what they see and explains anonymous surveys.

![The survey page an employee sees](media/employee-answer-page.png)

*The page an employee sees from the personal link.*

The link looks like `/surveys/s/<token>/`. It needs **no login**, and it is
personal: anyone holding the link can answer on that person's behalf, so
employees should not forward it.

At the top the employee sees the title, the description, and either a green note
**"Anonymous: your answers are not linked to you"** or **"Answering as &lt;name>"**,
plus "Open until ..." when there is a closing time. A counter such as "0 / 11"
shows how many questions have an answer, with a **Saved** time beside it once
something has been saved. Each question is a card with its number and text, a
red **Required** mark where it applies, and its answer buttons (for an
agreement scale: Strongly disagree to Strongly agree).

- **Answers are saved automatically** shortly after each change, with a "Saved
  14:32" message ("Not saved - check your connection" if it fails). The
  employee can close the page and return by the same link to carry on.
- **Submit answers** checks everything. Required questions that are empty, a
  number that isn't a number, or a date that isn't a date are marked in red, and
  nothing is submitted until they're fixed.
- After submitting, the employee sees a green tick, the survey's title and
  "Thank you - your answers are in". Opening
  the link again says "You have already answered this survey".

  ![Thank you page after submitting](media/thank-you-page.png)

  *The page after submitting.*

  ![Already answered page](media/already-answered.png)

  *The same link opened again.*
- A wrong or expired link says "Survey not found - the link is wrong or no
  longer valid. Ask HR for a new one". An address that tries many wrong links
  (30 in 10 minutes) is blocked for the rest of that window.

  ![Link not found page](media/link-not-found.png)

  *A wrong link.*

  ![Survey not open page](media/survey-not-open.png)

  *A link used after the closing time or after Close.*

## **Anonymous surveys**

An anonymous survey stores the answers without the employee. This is how it
works:

- While a person is still answering, their draft is tied to their invitation, so
  they can come back to it.
- The moment they **submit**, that tie is cut inside the same transaction. From
  then on the invitation says **Submitted** and the response says nothing about
  who it came from.
- HR therefore always sees **who has answered** (the Audience tab) but not
  **what each person answered**. The results can't be filtered by department
  or employee, and the CSV has no employee columns.

A **non-anonymous** survey keeps the link, so the Results tab can be filtered by
department and the CSV shows each employee's name and department. The employee
is told which kind it is before they answer.

---
