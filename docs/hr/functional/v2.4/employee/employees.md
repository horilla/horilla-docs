# **Employees**

**Employees** is the list of everyone in the company. This page also covers how to create an employee, import and export in bulk, and archive or delete a record.

## **The employee list**

Go to **Employee → Employees**. This is the list of everyone, sorted by employee ID.

![Employees list with search, view switch, filter, actions, create and row actions](media/employees-list.png)

1. Search
2. The list or card switch
3. Filter
4. Actions
5. Create
6. The Offline / Online filter chips
7. The row action icons

You can search by name or by **Badge ID**. The default columns are Employee (with badge ID), Email, Phone, Department, Shift, Reporting Manager and Company. The column button at the end of the header adds Job Position, Work Type, Employee Type, Job Role, Date of Joining and History. The green and grey chips filter people who are online or offline now. Click anywhere on a row to open the profile.

The icons at the end of each row are, from left to right: **Export Individual Data**, **Allocations**, **Send Mail**, **Archive**, **Edit** and **Delete**.

The card view shows the same people as cards with a photo, name, badge ID, email and job position.

![Employees in card view](media/employees-card-view.png)

1. The switch
2. The online and offline chips
3. An employee card
4. The card menu

### **Filter and group**

![Employees filter panel with name, work info and groups sections](media/employees-filter-panel.png)

1. Name or Badge ID
2. The Work Info group
3. Groups & Permissions
4. Apply

The **Work Info** group filters by email, company, reporting manager, department, job position, shift, employee tag, active status, currently working, present on a date and attendance status (on time, late arrival or early departure). **Advanced** lets you build your own conditions, and **Group By** groups the list by job position, department, shift, work type, job role, reporting manager or company, nested if you like.

::: info After 2.4.0: saved filters
Read from the source of 2 December 2026; the demo workspace does not run it yet. Once you have a filter you like, click the **Save filter** icon in the row of filter tags. A small window asks for a **Title** (up to 20 characters), a **Colour** and a **Default** tick box. The saved filter then shows as a coloured chip on that page and on its tabs, and nowhere else. Tick **Default** and Horilla applies that filter for you each time you open the page, as long as you have not typed or picked a filter yourself. Only one filter per page can be the default, and a new default replaces the old one. **Clear all** still shows everyone, so a default filter never traps you. Saved filters belong to you; other people do not see them. The same works on every list and card page, not only Employees.
:::

### **Select several employees**

Tick rows to select them. Three buttons appear above the table: **Unselect**, **Select all** and **Update**.

![Two employees selected with Unselect, Select and Update buttons](media/employees-selected-rows.png)

1. The selection buttons
2. The selected rows

**Update** opens a form that changes one or more fields for everyone selected, such as department, job position, shift, work type, reporting manager and several personal details. Horilla creates a missing work information or bank record for you first.

### **The Actions menu**

![Actions menu with Import, Export, Archive, Un-archive, Bulk mail, Reset Password, Send Invitation and Delete](media/employees-actions-menu.png)

1. The Actions button
2. Its menu

These work on the selected employees: **Import**, **Export**, **Archive**, **Un-archive**, **Bulk mail**, **Reset Password**, **Send Invitation** and **Delete**. Import and the password actions need the *change employee* permission, and archive and delete need *delete employee*.

## **Create an employee**

Click **Create** on the Employees page. You need the *add employee* permission. The form has four steps: **Personal Information**, **Work Information**, **Bank Information** and **Additional Information**.

![Add New Employee step 1 with basic identity, contact and address, personal details and photo](media/employee-create-step1.png)

1. Basic identity
2. Contact & Address
3. Personal Details
4. The profile photo

**Basic Identity** has the Badge ID, First Name, Last Name, Email, Phone and Gender. First name, email, phone and gender are required. The Badge ID fills itself in from the company prefix (for example LW-0039) and goes up by one for each new person. Click **Show** beside it to read or change it. The photo can be JPG, PNG or SVG up to 5 MB.

**Contact & Address** holds the address, country, state, city and zip. **Personal Details** holds date of birth, qualification, experience, marital status and children.

![Bottom of step 1 with emergency contact and the Save and Continue button](media/employee-create-step1-bottom.png)

1. Emergency Contact
2. Cancel
3. Save & Continue

Click **Save & Continue**. This saves the person. Horilla also creates their login at the same time:

- The username is their email address.
- The password is random, so nobody knows it yet.
- They get permission to see and edit their own profile.
- An invitation email titled "Access your HRMS Portal" is sent. In our earlier test on a local copy it showed as *Failed* in the **Mail Log** tab because no mail server was set up.

![Work Information step with position, employment details and reporting](media/employee-create-step2.png)

1. Position
2. Employment Details
3. Reporting & Location

**Work Information** sets the department, job position, job role, work type, employee type, shift, company, reporting manager, work location and tags. The Work Information and Bank Information screenshots show the same steps opened with **Edit** on an existing employee (Priya Nair), because the later steps need a saved person. Nothing was changed or saved. The job position list narrows once you pick the department. You can create a missing department, position, role, work type, employee type or shift from the drop-down without leaving the form.

![Bottom of the work information step with contact, joining date and salary from the contract](media/employee-create-step2-bottom.png)

1. Contact & Compensation
2. Cancel
3. Save

Here you add the work email and phone, the **Joining Date** and an optional **Contract End Date**. Basic Salary, Monthly CTC and Salary Per Hour are shown but cannot be typed in. They come from the employee's contract. Use **Edit in contract** to change them.

When you save work information on an existing employee, Horilla asks why.

![Why this change dialog with title, description, highlight and tag](media/employee-save-reason.png)

1. Updation title
2. Description
3. Highlight
4. Tag
5. Save

The reason is stored in the **History** tab. Turn **Updation highlight** on to flag an important change.

![Bank Information step with account information and bank address](media/employee-create-step3.png)

1. Account Information
2. Bank Address
3. Cancel / Save

**Bank Information** needs the bank name, account number, branch, bank code #1 and address. Bank code #2, country, state and city are optional. After a save the employee appears in the list straight away.

The fourth step, **Additional Information**, holds the extra fields your company has defined under **Configuration → Additional Info Fields** (see [Configuration](/hr/functional/v2.4/employee/configuration)). On the demo workspace it shows a required Badge number, a parking spot, a T-shirt size, a forklift certification date, a handbook upload and similar items. The same fields appear as an **Additional Information** card under Bank Information on the profile. If nobody has defined extra fields, you will not see this step.

![The Additional Information section of the employee form with required, dropdown, date and file upload fields](media/employee-create-step4.png)

1. The Additional Information section
2. A required text field with its help text
3. A dropdown
4. A date field
5. A file upload
6. Cancel and Save

Each extra field is drawn as its type: a text box, a number box, a date picker, a drop-down, a Yes / No drop-down, a larger text area or a file upload. A red star marks a required field, and the small grey line under a field is the help text its creator wrote, for example "Printed on the building access card". The section has its own **Save** button, like the other steps. Fields left empty simply show **Not set** on the profile.

## **Import and export employees**

### **Import**

Choose **Actions → Import**. This opens the **Master Data Import** wizard with *Employees* already selected.

![Master Data Import page set to Employees with template, mode switch and upload area](media/employees-import-page.png)

1. Data to import
2. Download Template
3. The three modes
4. The upload area
5. The field list

1. Click **Download Template**. It covers personal details, work information and bank details together. Open the **Fields** list to see them (it showed 41 fields on the demo workspace); the required ones are highlighted.
2. Pick a mode: **Create New** (existing badge IDs and emails are skipped), **Update Existing**, or **Create or Update**.
3. Drop the CSV or Excel file (up to 10 MB). Nothing is saved yet.
4. Match your columns to Horilla's, fix whatever it flags and confirm.

Import needs the *change employee* permission. A note on the page reminds you that rows without a company go to the company you are working in, and rows that name another company are rejected. **Settings → Master Data → Import History** lists earlier imports.

### **Export**

Choose **Actions → Export**. The export applies to the selected people, or to the whole filtered list if nobody is selected.

![Export Employees window with file name, format, field picker and export order](media/employees-export-dialog.png)

1. File name
2. Format
3. The available fields
4. The export order
5. Export

Type a file name or leave it blank, choose **Excel, CSV or PDF**, tick the fields and drag them into the order you want. Employees only see this if export access is allowed for them (see [Settings that affect employees](/hr/functional/v2.4/employee/configuration)).

## **Archive, delete and replace**

**Archive** removes an employee from the lists but keeps all their records, and stops them from signing in. **Un-Archive** brings them back. **Delete** removes them for good and may be refused when other records depend on the employee.

Archiving is blocked while the person still holds a responsibility, such as being someone's reporting manager, or a recruitment or onboarding stage manager. Horilla then shows a **Can't Archive** window and asks you to choose a replacement.

![Can't Archive window with a Replace Employee choice](media/employees-archive-blocked.png)

1. The message
2. The Replace Employee table
3. Cancel / Submit

Pick the person who takes over and click **Submit**. Then the archive goes ahead. Horilla also stops you from archiving the last superuser.

This one screenshot comes from the earlier local copy (so the names differ from the rest of these pages). Opening the window means pressing Archive, and we did not want to archive anyone on the shared demo workspace.
