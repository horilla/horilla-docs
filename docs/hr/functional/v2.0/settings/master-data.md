# **Master Data: Import Data and Import History**

The Master Data group brings people, candidates, leave balances and assets into Horilla from a file, and keeps a log of every import.

## **Import Data**

**Settings → Master Data → Import Data** (`/master-import/`). A three-step wizard for bringing people, candidates, leave balances and assets into Horilla from a CSV or Excel file. Nothing is saved until the last step.

![Master Data Import start page](media/settings-import-data.png)

1. The three steps
2. The Data to Import list
3. Download Template
4. Continue
5. The mode tabs
6. The drop zone
7. The Fields list
8. The company note

**What you can import**

| Data set | What a row is | How existing records are found | Modes |
|---|---|---|---|
| Employees | A person with work, pay and bank details (41 columns here, including the workspace's own additional-information fields) | Badge ID, Email or Phone | Create, Update, Both |
| Candidates | An applicant for an open recruitment (15 columns) | Not applicable | Create only |
| Leave Balances | One balance for one employee and leave type (5 columns) | Badge ID and Leave Type | Create, Update, Both |
| Assets | One asset in the register (12 columns) | Serial No. | Create, Update, Both |
| Asset Allocation | One asset given to one employee (17 columns) | Badge ID and Serial No. | Create, Update, Both |

The list in (2) only shows the data sets you may import. An administrator sees all five. A person sees Employees with *add employee*, Candidates with *add candidate*, Leave Balances with *add available leave*, Assets with *add asset* and Asset Allocation with *add asset assignment*. The Update and Both modes also need the matching *change* permissions.

**Step 1 — Upload.** Choose the data set. **Download Template** (3) gives an Excel file with one example row and a yellow header row (read from the product code; we did not download it). This is the layout the page expects, although any column order and names work because you match them in step 2. The **Fields** line (7) opens the full list of columns, with required ones highlighted. Choose a mode (5) where offered, drop or browse for the file (6) and press **Continue** (4), which is switched on once a file is chosen. The file must be .csv, .xlsx or .xls, up to 10 MB, and have at least one record. The note (8) says which company the rows go to: with one company selected, rows with no company go there and rows naming another company are rejected; with *All Company* selected, rows may name any company and a new company is created from its name.

![Fields list open with Update Existing selected](media/settings-import-data-fields.png)

1. The Update Existing tab
2. The line that explains it
3. The open Fields list with the required ones highlighted

The three modes: **Create New** adds records and skips ones that already exist. **Update Existing** finds records and changes only the cells the sheet fills in (blank cells leave the current value alone). **Create or Update** does both in one import.

**Step 2 — Match Columns.**

![Match Columns step](media/settings-import-data-match.png)

1. The file name and size
2. Choose Another File and Continue
3. The table headings
4. The file column chosen for each field
5. The Matched or Skipped state
6. The columns not used

Horilla matches your columns to its fields by name and by common alternatives ("sex" for Gender, "dept" for Department) and shows an example value from your file. Change any choice, or choose "Don't Import". Required fields must be matched before Continue works. For Employees, a single Full Name column can replace First Name and Last Name. In Update and Both modes you also tick which fields find the person (Badge ID, Email, Phone); all ticked fields must agree.

**Step 3 — Confirm and Import** (read from the product code; we did not run a check). Horilla checks every row and shows the rows that will be created or updated, the rows with a problem and why, and anything it will create along the way (companies, departments, job positions, categories, batches). You can correct a cell on the page, leave a row out, and download the valid, error or skipped rows as a sheet. Rows with a problem do not stop the others. **Import** then writes the good rows in one go; if something fails unexpectedly the job is marked Failed and nothing is saved. Employees without a Password column get a random password that nobody knows, so they cannot sign in until you send an invitation or reset the password; a password you do give in the sheet is hidden in every downloaded file. The uploaded file is deleted after a successful import, so corrections must be uploaded again.

**Who can use it.** Administrators and people with the permissions above. Sofia is sent back to the dashboard (checked). Jobs belong to the person who started them: a person only sees and continues their own, an administrator sees all.

## **Import History**

**Settings → Master Data → Import History** (`/master-import/history/`). A log of every file brought in through the wizard (the latest 100).

![Import History list](media/settings-import-history.png)

1. The search box
2. New Import
3. The column headings
4. The Status badges
5. The row action icons

Columns: **Data** (which data set), **File**, **By**, **When**, **Imported** and **Errors** (counts) and **Status**.

| Status | Meaning | Action icon |
|---|---|---|
| Uploaded | The file is saved, nothing matched yet | Play: continue the import |
| Mapped | Columns matched, not yet imported | Play: continue the import |
| Imported | Finished (with the count of rows written) | Eye: view the summary; a download icon appears when some rows had errors |
| Failed | The import stopped with an error and nothing was saved | Eye: view the summary |

**New Import** returns to the first step. Opening **View Summary** shows the finished job:

![Import summary with one row not imported](media/settings-import-history-summary.png)

1. The status badge
2. The counters
3. The records created along the way
4. The rows that were not imported with the reason
5. Download Error File
6. Import History
7. Upload Corrected Rows or Start Another Import

The summary says how many rows the file had, how many were imported and how many had errors, lists new categories, batches and other records created, and lists each rejected row with its problem (here "Quantity is required."). **Download Error File** gives those rows with an Errors column so you can fix and upload them again.

**Who can use it.** Any signed-in person can open the page, but it lists only their own imports; Sofia sees "Nothing has been imported yet." An administrator sees everyone's. We only opened existing entries and downloaded nothing.
