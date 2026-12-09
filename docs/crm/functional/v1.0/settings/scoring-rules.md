# Scoring Rules

Award weighted points to leads and opportunities through rule-based criteria, so the most promising records rise to the top.

## Introduction

Scoring Rules let an organisation assign weighted points to records in the Leads and Opportunities modules. The rule-based criteria help CRM users prioritise high-quality leads and the opportunities most likely to close. A rule can combine multiple conditions and logical operators, and scoring can be either additive or subtractive.

## Key Features and Functionalities

### Accessing Scoring Rules

**Path:** **Settings → Base → Scoring Rules**. Administrators can view, create and manage scoring rules across modules.

### 1. Scoring Rules list view

All created rules are shown in a table.

| Column | Contents |
| --- | --- |
| Rule Name | Name given to the rule. |
| Module | Lead or Opportunity. |
| Is Active | Whether the rule is currently in use. |
| Description | Description of the rule. |
| Actions | Row-level actions. |

- Edit an existing rule.
- Delete a rule.
- Activate or deactivate a rule with a toggle.
- Search and filter to find rules quickly.

![Scoring rules list view with rule name, module and status columns](../assets/shots/scoring-rules-1.png)

*Scoring rules list view.*

### 2. Create a new scoring rule

1. Click **New** to open the creation form.
2. Enter the rule details.
3. Click **Save**.

| Field | Description |
| --- | --- |
| Rule Name | A unique name for the rule. |
| Module | Lead or Opportunity. |
| Description | A meaningful description of what the rule does. |
| Is Active | Turns the rule on or off. |

![Create scoring rule form](../assets/shots/scoring-rules-n-single.png)

*Creating a scoring rule.*

### 3. Add rule criteria

1. Click the rule to open its Rule Detail View.
2. Click **New** to add criteria.
3. Configure the criteria fields.
4. Optionally click **+ Add More** to add further conditions.
5. Click **Save**.

| Field | Description |
| --- | --- |
| Points to Award | Numeric value of the score. |
| Operation Type | Add or Subtract. |
| Field | A field belonging to the module. |
| Operator | A comparison operator such as Equals, Contains or Greater Than. |
| Value | The value the field is matched against. |
| Logical Operator (optional) | AND or OR, used to combine multiple conditions. |

![Rule criteria form with points, operation type and conditions](../assets/shots/scoring-criteria.png)

*Adding rule criteria.*

### 4. Scoring rule detail view

Clicking a scoring rule opens its detail view, which contains:

- **Rule Information:** rule name, module, status and description.
- **Criteria List:** each criterion's fields, operators, values and scoring action.
- **Actions:** edit a criterion, or delete it.

Criteria follow the permissions of the scoring rule: adding a criterion needs the add permission, editing needs change and deleting needs delete. The Is Active switch in the rules list is greyed out for users who cannot change rules.

![Scoring rule detail view with rule information and criteria list](../assets/shots/scoring-rules-n-detail.png)

*Scoring rule detail view.*

## Benefits

- **Automated lead qualification:** points are assigned to leads according to business logic.
- **Opportunity prioritisation:** the opportunities most likely to close stand out.
- **Customisable rules:** flexible field conditions, operators and scoring logic.
- **Improved sales efficiency:** effort concentrates on high-potential records.
- **Data-driven decisions:** leads and opportunities are ranked and filtered objectively.
