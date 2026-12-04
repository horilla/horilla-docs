# **Menu Access Restrictions**

**Menu Access Restrictions** decides which regular employees may use a short list of employee-related features, such as the employee list and some dashboard charts.

**Where:** Settings → General → Menu Access Restrictions (`/settings/user-accessibility/`).

**Who:** The menu entry shows to people with the *view permission* permission. Changing a rule needs *change permission* (read from the product code). The administrator can open it; Ravi, Sofia and Tom were sent back to their dashboard.

The menu calls this page **Menu Access Restrictions**, but the title on the page is **Default Accessibility** (hover the small ⓘ for "Limit default view access to horilla feature"). It does not hide ordinary menu items. It decides which regular employees may use a short list of employee-related features.

![Default Accessibility list with seven features](media/settings-menu-access-restrictions.png)

1. The seven features
2. The red Clear Filters button on each row

| Feature | What it controls (read from the product code) |
|---|---|
| **Default Employee View** | Whether a person who is not a reporting manager and has no *view employee* permission sees the **Employee → Employees** menu entry and can open the employee list. |
| **Default Employee Detailed View** | Whether such a person can open another employee's profile page. |
| **Can view Gender Chart**, **Can view Department Chart**, **Can view Employees Chart** | Whether the person sees those charts on the Dashboard. |
| **Can view Birthdays** | Whether the person sees the Birthdays card on the Dashboard. |
| **Profile Edit Access** | Who may edit their own profile. This row only shows while **Restrict Profile Edit** is on in System Preferences. |

People who hold the matching permission, and reporting managers, are never locked out by these rules; they only limit everyone else. If a feature has no rule at all, every employee can use it.

Click a row to open it.

![Default Employee View rule opened](media/settings-menu-access-form.png)

1. The feature
2. Its Clear Filters button
3. The Restrict All switch
4. The explanation
5. The filter fields

- **Restrict All** switches the feature off for all normal users.
- Below it, a blue note explains the rule: *only the employees selected in any of the fields will have access; if none are selected, the feature is available to all normal users and employees.* The fields are **Employee, Job Position, Department, Work Type, Employee Type, Job Role, Company, Shift, Tags, Groups, Permissions** and **Exclude Employees**. A person gets access if they match **any** of the values you picked in any field.
- In the sample company, Default Employee View has all five departments selected (Engineering, Design, Sales, Finance, People), which in practice lets everyone who works in a department use it.
- The red **Clear Filters** button (2) removes the whole rule for that feature.

There is **no Save button**. Read from the page code: a rule is saved the moment you change a selection or the Restrict All switch, and Clear Filters saves at once. Treat this page as live.
