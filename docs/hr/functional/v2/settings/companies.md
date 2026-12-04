# **Companies**

This page belongs to the **Organization** group of Settings, which describes the company: which companies exist, how it is divided into departments, which job positions and roles belong to them, and which days are weekly days off. The pages need the *view* permission for their own item. Ravi, Sofia and Tom could not open any of them.

Most Organization pages share the same layout: the page title, a **Search** box and a **Create** button at the top, then the list with **Edit** and **Delete** icons on each row. Create and Edit open as a window on top of the page. Deleting always opens a confirmation window that lists everything that depends on the record.

::: warning Careful
Departments, job positions, job roles and companies are used by employee records, contracts, leave and payroll. Renaming one changes it everywhere it is used. Deleting one that is in use is blocked unless you tick the confirmation boxes in the delete window; we never pressed Delete.
:::

**Where:** Settings → Organization → Companies (`/settings/company-view/`).

**Who:** People with the *view company* permission. Create, edit and delete need the *add*, *change* and *delete company* permissions.

![Companies list](media/settings-companies.png)

1. The search box
2. Create
3. The company table
4. The edit and delete icons

The table has the columns **Company** (logo and name), **Hq**, **Address**, **Country**, **State**, **City**, **Zip** and **Actions**. The icon at the end of the Actions heading chooses which columns to show. The sample workspace has one company, Lakeside Works Inc., marked as headquarters, at 400 W Lakeside Ave in Chicago. The small **Select** button above the table selects rows; with a row selected, an **Update** button appears that changes country, state, city and zip for all selected companies together (read from the product code).

Click **Create** to add a company.

![Create Company window](media/settings-companies-form.png)

1. The logo
2. Name
3. Hq
4. Address
5. Country
6. State
7. City
8. Zip
9. The Save buttons

| Field | What to enter |
|---|---|
| Logo | Optional. A picture of the company. JPG, JPEG, PNG, WEBP or SVG, up to 5 MB (read from the product code). Without one, a default Horilla image is shown. |
| Name | Required, up to 50 characters. |
| Hq | A switch that marks the company as the headquarters. |
| Address | Required. |
| Country | Required. Pick from the list. |
| State | Required. The list depends on the country, so pick the country first. |
| City | Required. |
| Zip | Required, up to 20 characters. |

A company name together with its address must be unique (read from the product code). **Save And Add Another** saves and opens an empty form. Editing a company opens the same form with its values and a single **Save** button.

**Delete.** The delete window for Lakeside Works Inc. lists **392 protected records and 474 other related records**, for example 38 employee work records, 25 allowances, 39 deductions, 12 holidays, 6 payroll batches, 4 recruitments, 8 projects and 5 biometric devices. That shows how much hangs on a company. Do not delete a company that has employees or payroll.
