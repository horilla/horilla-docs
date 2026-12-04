# **Explorer**

The Explorer builds pivot tables and charts from a module's data. It is the tool for slicing data your own way when no standard report answers the question.

The **Explorer** is a pivot tool: you choose the rows and the columns and Horilla counts the data. Use a standard report when one already answers your question. Use the Explorer to slice a module's data your own way. Open it from **Reports → Explorer**, or from **Open in Explorer** on a report page.

## **Pick a module**

![The Explorer page with a card for each module](media/report-explorer-picker.png)

1. The note at the top
2. The Standard Reports button
3. The module cards

There is one card for each module you may open: **Employee**, **Attendance**, **Leave**, **Payroll**, **Recruitment**, **Asset** and **Performance**. A card needs the matching *view* permission (for example *view payslip* for Payroll). A module that is not installed has no card. The administrator on the demo workspace saw all seven. Click **Open explorer** on a card. **Standard Reports** takes you back to the catalog.

## **A module's explorer**

![The Employee explorer with its buttons, calculation box, field boxes and table](media/report-explorer-employee.png)

1. Filter
2. Templates
3. Export Table
4. View As
5. The calculation box
6. The Rows box
7. The Columns list
8. The table

The page has these parts:

- **Filter**, **Templates** and **Export Table** at the top right.
- **View As** chooses how to show the result.
- The **calculation box** (it starts with **Count**) chooses what to calculate.
- The **Rows** box at the top and the **Columns** list at the left hold the fields you can drag.
- A narrow strip called **Available fields** at the far left holds the fields that are not in use. Click its arrow to open it.
- The **table** or chart is below.

When you open an explorer for the first time it shows a plain table with one row for each record and one column for each field in the Columns list. For Employee that is Badge ID, Name, Phone, Email, Department, Job Position, Job Role, Shift and Company. More fields, such as Gender, Work Type and Employee Type, wait in **Available fields**.

## **Build a pivot**

Drag a field by its handle and drop it in another box. The page says: *Drag fields between the boxes below to change how this report is grouped.*

::: warning Careful
The two labels are the wrong way round in 2.4.0. A field you drop in the box labelled **Rows** (at the top) is spread **across** the table as column headings. A field in the list labelled **Columns** (at the left) runs **down** the table as rows. We checked it on the demo workspace: Gender in the top box made the Female and Male columns, and Department in the left list made one table row for each department.
:::

The quickest way to see a pivot is to start from a template (below). To build your own:

1. Drag **Department** from the Columns list into the **Rows** box. Department now runs across the table as headings.
2. Drag the fields you do not need out of the Columns list into **Available fields**.
3. Pick a calculation in the calculation box. **Count** is the default. Others include **Count Unique Values**, **List Unique Values**, **Sum**, **Integer Sum**, **Average** and **Median**, plus some statistical choices such as the minimum and maximum. Sum and Average need a number field.
4. Pick **View As** to see the same numbers as a chart.

On the demo workspace we dragged one field to check the direction and then reloaded the page. We did not save anything.

## **Templates**

A **template** remembers an arrangement of fields so you do not have to build it again.

![The Templates menu with a name box, Save Current Arrangement and the list of templates](media/report-explorer-templates.png)

1. The template name box
2. Save Current Arrangement
3. The list of templates

The Employee explorer comes with six ready-made templates: **Company Overview**, **Headcount by Job Position**, **Diversity Snapshot**, **Workforce Composition**, **Headcount by state** and **Headcount by department and gender**. Click one to apply it. The other explorers have their own set. A small bin beside each template removes it; Horilla does not let you remove or overwrite the ready-made ones (read from the product code; we did not run it).

![The Employee explorer after applying the Headcount by department and gender template](media/report-explorer-pivot.png)

1. The Templates button with the template name
2. The Rows box
3. The Columns list
4. The table

*The template is Headcount by department and gender.*

The table shows the headcount for each department, split into Female and Male: Design 5 (3 and 2), Engineering 14 (8 and 6), Finance 3 (1 and 2), People 5 (3 and 2) and Sales 8 (4 and 4). The totals row reads 19 Female, 16 Male and 35 in all. To clear the template, click it again in the list: the page reloads to the plain table.

To save your own arrangement, type a name in the box and click **Save Current Arrangement**. It is saved for you only and for that explorer only. A name already used by one of your own templates is overwritten (read from the product code). We did not save a template on the demo workspace.

## **View as a chart**

**View As** has twelve choices: **Table**, **Heatmap**, **Row Heatmap**, **Col Heatmap**, **Horizontal Bar Chart**, **Horizontal Stacked Bar Chart**, **Bar Chart**, **Stacked Bar Chart**, **Line Chart**, **Area Chart**, **Scatter Chart** and **Multiple Pie Chart**. The heatmaps colour the table cells by size. The others draw a chart from the same rows and columns.

![The same pivot shown as a stacked bar chart](media/report-explorer-chart.png)

1. View As
2. The chart

*It reads Count vs Gender by Department, with one bar for Female and one for Male and one colour for each department.*

## **Filter the data**

**Filter** limits the data before it is counted. Each row has three parts: a **field**, an **operator** and a **value**. Click **Add more filter** to add another row and **Apply** to use them. Applied filters are listed as chips with a **Clear All** button.

![The Explorer Filter panel with one empty row, Add more filter and Apply](media/report-explorer-filter.png)

1. The Filter button
2. A filter row
3. Add more filter
4. Apply

Date fields also have relative choices such as today, yesterday, this week, last week, this month, last month, this year and last year. The week starts on the first day of the week set for your company (read from the product code; we did not run it).

## **Export Table**

**Export Table** downloads what is on the screen, in the arrangement you built. It has three choices.

![The Export Table menu with As PDF, As Excel and As CSV](media/report-explorer-export-menu.png)

1. Export Table
2. Its menu

The choices are **As PDF**, **As Excel** and **As CSV**. The button only appears if you may export the module's data (see [Where Reports is and who sees it](/hr/functional/v2.4/report#where-reports-is-and-who-sees-it)). We opened the menu and closed it without choosing a format.

## **Limits**

- The Explorer loads at most **5,000 rows** into your browser. If the module has more, it shows a warning and works on the first 5,000. Narrow the data with **Filter**, or use a standard report, which counts everything on the server.
- A pivot is calculated in your browser, so it is lost when you leave the page unless you saved a template.
- Fields and column names are those of the module, for example Department or Job Position. You cannot add your own formula fields.
