# **Employee Configuration**

**Configuration** holds the lists the Employee module uses, such as shifts, work types, employee types and tags. This page also covers the settings outside the Employee menu that change how employees behave.

## **The nine tabs**

Go to **Employee → Configuration**. It has nine tabs.

| Tab | What it holds |
|---|---|
| Shift | Shift names and their grace time |
| Shift Schedule | Day-by-day start and end times for each shift |
| Rotating Shift | Patterns that swap between shifts |
| Work Type | Work Type names such as Work From Office or Remote |
| Rotating Work Type | Patterns that swap between work types |
| Employee Type | Categories such as Permanent, Temporary or Trainee |
| Employee Tags | Coloured tags used to group and filter employees |
| Additional Info Fields | Extra fields that appear in the Additional Information step and card of every employee |
| Disciplinary Action Type | The action templates used when recording incidents |

![Shift tab in Configuration](media/configuration-shift.png)

1. The tabs
2. Search and Create
3. The list of shifts
4. Edit and delete icons

![Create Shift form](media/configuration-shift-form.png)

1. Employee Shift
2. Grace Time
3. Save

**Grace Time** is how late a person may clock in before Horilla counts them late. The grace times are created in the Attendance module.

![Shift Schedule tab showing a shift with its days](media/configuration-shift-schedule.png)

1. The tabs
2. Search and Create
3. Each shift with its weekdays, start time, end time, minimum working hours and auto check out

![Employee Tags tab](media/configuration-employee-tags.png)

1. The tabs
2. Search and Create
3. The tags with their colour

![Create Employee Tag form](media/configuration-employee-tag-form.png)

1. Title
2. Color
3. Save

![Disciplinary Action Type tab](media/configuration-disciplinary-action-type.png)

1. The tabs
2. Search and Create
3. The action types with their type and login block setting

![Create Action Type form](media/configuration-action-type-form.png)

1. Title
2. Action Type
3. Save

*The action type is Warning, Suspension or Dismissal.*

The earlier local copy shipped with First Warning, Last Warning, One Month Suspension and Dismissal, and only Dismissal had Login Block on. The sample company has its own six: Verbal Warning, Written Warning and Final Written Warning (type Warning), Short Suspension and Suspension with Login Block (type Suspension) and Dismissal for Cause (type Dismissal). Only Suspension with Login Block has Login Block on.

The **Additional Info Fields** tab lists the extra employee fields. Each row has a label, a type (Text, Number, Date, Dropdown, Yes / No, Long Text or File Upload), whether it is required, its order and whether it is active. The sample company has nine, for example Badge number (required), Parking spot, T-shirt size and Forklift certification expires, and one inactive field (Locker number).

![The Additional Info Fields tab with nine fields, their type, whether they are required, their order and whether they are active](media/configuration-additional-info-fields.png)

1. The tabs
2. Search and Create
3. The table
4. The Required column
5. The Active column

Click **Create** to add a field. The window has two steps.

![The Create Additional Info Field window with label, type, help text, a preview, and the Required and Active switches](media/configuration-additional-info-field-form.png)

1. The two steps
2. Label
3. Type
4. Help Text
5. Required
6. Active
7. Next

In the first step, **Field**, you give the field a **Label**, pick its **Type** (Text, Long Text, Number, Date, Dropdown, Yes / No or File Upload) and add optional **Help Text**. A **Preview** shows how the field will look on the employee form. Turn **Required** on to make people fill it in, and turn **Active** off to hide a field without deleting it. **Next** moves to the second step, **Order**, where you place the field among the others (we did not open this step, because it needs a label first and we saved nothing). A field with no label cannot go on: the window asks for one. Fields added here appear on every employee: as the Additional Information step of the form and as the Additional Information card on the profile.

The **Rotating Shift**, **Work Type**, **Rotating Work Type** and **Employee Type** tabs work the same way: a list, a **Create** button, and edit and delete icons on each row. A rotating shift names two or more shifts that it swaps between, and a rotating work type names two or more work types.

## **Settings that affect employees**

These are in **Settings**, not in the Employee menu. Open **Settings → General → System Preferences**.

![System Preferences with the badge prefix and login and profile switches](media/settings-badge-prefix.png)

1. Prefix for badge IDs
2. Restrict Login Account
3. Restrict Profile Edit

- **Prefix** is the text put in front of every new badge ID. The sample company uses `LW-`, so new people get badge IDs such as LW-0039.
- **Restrict Login Account** allows administrators to block and unblock employee logins. It switches on the **Block / Un-Block Account** action on profiles. It is on in the sample company, which is why **Block Account** shows in the profile menu above.
- **Restrict Profile Edit** stops employees from editing their own profile details.

![Work Information Tracking and Default Export Access settings](media/settings-work-info-tracking.png)

1. Work Information Tracking
2. Tracking Fields
3. Default Export Access

- **Work Information Tracking** saves a history record whenever work information changes. **Tracking Fields** picks which fields count. Leave it empty to track them all.
- **Default Export Access** lets every user in the company export data from any module.
