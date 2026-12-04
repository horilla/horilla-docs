# **Candidate Portal**

The **Candidate Portal** page controls whether people who applied can sign in to a portal to follow their application. Its menu entry sits under **Settings → Recruitment**.

Go to **Settings → Recruitment → Candidate Portal** (`/recruitment/self-tracking-feature/`). The page's own heading is *Candidate Self Tracking*. It controls whether people who applied can sign in to a portal to follow their application. You need the *view recruitment* permission to open it and the *add recruitment general setting* permission to change it (read from the product code). Ravi, Sofia and Tom are sent to their dashboard.

![Candidate Portal settings with two switches and a probation period](media/settings-candidate-portal.png)

1. The Recruitment group
2. Application Tracking
3. Rating Visiblity
4. Probation Period

- **Application Tracking** is meant to let candidates track their progress. The page says candidates can "track their application progress, view interview schedules, upload requested documents and see their overall rating". It is on in the sample company. Be careful about expecting it to act as a master lock. In the 2.4.0 code the *View candidate self tracking* action is offered for every candidate whatever this switch says, and neither the candidate login nor the portal page looks at it, so switching it off does not stop candidates who already have a password from signing in (read from the product code; we did not test a candidate sign-in). Archiving the candidate or closing the recruitment is what removes portal access.
- **Rating Visiblity** (the label is spelled that way) shows the candidate their overall rating on the portal page. On in the sample.
- **Default Probation Period (Days)** is 90 in the sample. It auto-fills each candidate's *Probation End* date from their joining date, so a candidate who joins on 1 March 2027 gets 30 May 2027. After you press **Save**, Horilla recalculates the probation end for every candidate in scope who has a joining date, not only for future hires (read from the product code).

The two switches save the moment you click them. We did not click any switch or press Save on this page. The Save button on the workspace is not in the 2.4.0 source we read, which saves when you leave the field, so check how it behaves on your own copy.

Everything is stored per company. With a company chosen in the company switcher, the banner reads "Company-specific settings"; with **All companies** the page edits the settings that apply to every company (read from the product code).
