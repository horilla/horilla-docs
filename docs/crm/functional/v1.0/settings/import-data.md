# Import Data

Bring external data into the CRM through a step-by-step wizard with field mapping, value mapping and downloadable templates.

## Introduction

The Import Data module moves external data into the CRM from spreadsheets and other sources. It supports the **Leads**, **Accounts**, **Contacts** and **Opportunities** modules and offers a structured import wizard, field mapping, value mapping for choice fields and a downloadable template generator, with the aim of accurate, duplicate-free data migration.

## Key Features and Functionalities

### 1.1 Import wizard overview

**Purpose:** guide users step by step through an efficient import.

**Access:** **Settings → Data Management → Import Data**.

The Import Data interface has two tabs:

- **Import Data:** starts a new import.
- **Import History:** shows past imports and their logs.

![Import Data page with the Import Data and Import History tabs](../assets/shots/import-wizard.png)

*Import wizard overview.*

### 1.2 Download import template

**Purpose:** provide a pre-formatted file with the correct column headers for the chosen module.

1. Click **Download Template** on the Import Data page.
2. Select the **Module** — Lead, Account, Contact, Opportunity and so on.
3. Choose which fields to include. Required fields are pre-selected and cannot be deselected.
4. Select the file format: **CSV** or **XLSX**.
5. Click **Download** to get the template.

![Download import template dialog with module and field selection](../assets/shots/import-template.png)

*Downloading an import template.*

### 1.3 Upload file

**Purpose:** start the import by choosing a module and uploading the source file.

1. Choose the **Module**.
2. Enter an **Import Name**, for example "Q4 2025 Lead Import".
3. Upload the data file. CSV and XLSX files are supported, in any letter case of the extension. Older `.xls` files are not offered. A file can be up to 10 MB and 10,000 rows. CSV files saved by Excel, with a byte order mark or Windows-1252 encoding, are read correctly.
4. Click **Next** once the file has been validated.

![Upload file step with module, import name and file picker](../assets/shots/import-upload.png)

*Uploading the source file.*

### 1.4 Map fields

**Purpose:** match the columns in the file to CRM fields. The step shows a list of fields; click a field to open its card on the side. The card asks “Which column in your file has the …?”, shows an **Example from File** and has a **Fallback Value**, used when the file has nothing for the field (the cell is empty, a value has no match, or no column is selected).

| Column | Contents |
| --- | --- |
| Field | Name of the CRM field. |
| Mapped File Column | Matching column in the uploaded file. |
| Status | Mapping progress for the field:  **Auto Mapped** ,  **Mapped** ,  **Not Mapped** ,  **Using Fallback** ,  **Mapped + Fallback**  or  **Check values** . |

- The **Field** and **Excel Column** headings have help icons that explain them.
- Fields marked with `*` are required.
- Fields whose names match are mapped automatically.
- Fields shown as **Not Mapped** need manual mapping or a fallback value.
- Text fields are accepted as they are, even when a column looks like numbers, dates or emails. Number, date, email, URL, yes/no, relation and required fields are still checked.
- If a number in the file cannot be read, the fallback value is used. The row fails only when no fallback is set or the fallback is not a number.

#### How values are read

Values are read the way the create form reads them, so the same text gives the same result.

- A date, time or date-time is read in your date, time and date-time format, then the company's, then ISO. A value that carries its own time zone offset keeps it.
- Numbers accept `1,234.50`, `1.234,50` and `12,34,567.89`. `5.0` reads as 5.
- An empty Excel cell stays empty, instead of becoming the word “nan”.
- Text in any script, such as Malayalam, Arabic or Chinese, is matched as written.
- Fields with choices work for any field type, and a blank cell never clears a value a record already has.

#### Match by (relation fields)

A relation column, such as the owner of a lead or the account of a contact, has a **Match by** choice on the mapping step.

- **Name** (the default) matches the record's name.
- **ID** matches the record's ID, so a file of IDs needs no value-by-value mapping.
- Some models offer more, such as a user by username or email, a contact or lead by email, or an account by name. A model that lists nothing offers only Name and ID.
- Changing the choice maps the column's values again.
- A value that matches no record is an error, also when the field can be empty. An empty cell is still allowed. A name shared by two records is an error that asks you to match by ID or another unique value.

#### Value mapping for choice and relation fields

- Appears for fields with fixed choices, such as Lead Source or Industry, and for foreign key fields.
- The unique values found in the file are listed, each to be mapped to a CRM option.
- Values whose names match are mapped automatically.
- Values left unmapped can be assigned manually or allowed to fall back to the fallback value.

Click **Next** once all required fields are mapped. If the check finds errors, **Skip Errors & Continue** appears next to **Next**: rows with those errors are skipped when the import runs and are listed in the error file.

![Field mapping screen matching file headers to CRM fields](../assets/shots/import-map.png)

*Mapping fields.*

### 1.5 Action configuration

**Purpose:** decide how new and existing records are handled.

| Import option | Behaviour |
| --- | --- |
| Create new records | Adds every row as a new record. |
| Update existing records | Updates records that already exist. |
| Create and update | Updates records that match, and creates new ones for the rest. |

When updating, **How should existing records be found?** is required. Pick the fields that identify a record, such as Email; a row updates an existing record when these fields have the same values. Rows with no match are skipped when only updating. Click **Next** to continue.

- Updating needs the **change** permission as well as add. If the import is refused, the review page shows why.
- An update finds records only in the active company and never moves a record to another company. Text is matched without regard to case.
- A row that repeats another row of the file is reported when you only create records.
- **Time zone of the dates and times in your file** appears on this step only when a date-time field is mapped. Choose **UTC** (the default, since files from other systems are usually UTC), **My time zone**, or any other. The times are stored as UTC. Dates without a time are not shifted. The active company's time zone is used for company-level defaults.

Each record is saved like the create form saves it, so workflow rules, history and custom save logic run, and values are checked for length, email, URL and choices. A bad row shows a clear message. The company's field requirement settings are enforced, and only fields the mapping step offers can be set.

![Action configuration step with import options and record match field](../assets/shots/import-action.png)

*Action configuration.*

### 1.6 Import summary

**Purpose:** review the settings before the import runs.

- The chosen **Module**, the uploaded **File Name** and the selected **Import Action**.
- The number of fields mapped. Use **Edit** to go back and change a step.

Click **Import** to start.

![Import summary showing module, file and mapping counts](../assets/shots/import-summary.png)

*Import summary.*

### 1.7 Import completion

**Purpose:** report the results once the import has run.

- A heading that says **Import completed successfully**, **Import completed with some errors** or **No records were imported**.
- Counts of **Records Created**, **Records Updated** and **Errors**, with **Rows imported** out of the total.
- **Errors encountered**: the first few errors, each cut short. The full text is in the error report, which you can download with **Download Error Report**.
- **Import details**: file, module, import action, who imported and when.

One bad row no longer fails the whole import: if the bulk save fails, rows are saved one by one and only the failing rows are skipped and listed as “Database error”. A file with no data rows is rejected at upload, and an import that reads zero rows is recorded as failed.

Under **What next?** you can click **Import More Data** to start another import, open the module to review the imported records, or click **View Import History** for the logs.

![Import completion screen with statistics and processing summary](../assets/shots/import-complete.png)

*Import completion.*

### 1.8 Import history

**Purpose:** track import activity for review, auditing and error recovery.

**Access:** the **Import History** tab on the Import Data page.

| Detail | Contents |
| --- | --- |
| Import Name | Name given when the import was run. |
| Module | CRM module the data was imported into. |
| Original Filename | Name of the uploaded file. |
| Status | Completed or Failed. |
| Success Rate | Percentage of rows imported successfully. |
| Duration | How long the import took. |
| Created At | Date and time of the import. |
| Created By | User who ran the import. |
| Imported File | Download of the original file. |
| Error File | Download containing only the failed rows with their error details, so they can be corrected and re-imported. |

![Import history listing past imports with status and success rate](../assets/shots/import-history.png)

*Import history.*
