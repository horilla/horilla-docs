# Lead Stages

Define the stages a lead moves through in the pipeline, including their order, probability and stage type (Open, Converted or Lost).

## Introduction

**Path:** **Settings → Lead → Lead Stages**. The page title is **Lead Stages**, with the description “Define the stages a lead moves through in your pipeline.” Stages can be reordered by dragging the handle in **Status Order**. Each stage has a **Stage Type**: **Open**, **Converted** or **Lost**. A company keeps one Converted stage. Stages are always ordered as the open stages first, then Converted, then Lost.

## 1. Lead stage list

| Column | Contents |
| --- | --- |
| Status Order | Position in the pipeline. Drag the handle to reorder. |
| Status Name | Name of the stage, such as New, Contacted, Qualified, Proposal, Convert or Lost. |
| Is Final Stage | Worked out from the stage type. Checked for the Converted stage, the one stage where a lead ends as converted. |
| Probability | Default probability for the stage, from 0.00 to 100.00. |
| Actions | Edit or delete the stage. |

![Lead Stages list with New, Contacted, Qualified, Proposal, Lost and Convert](../assets/shots/lead-stage-list.png)

*Lead Stages.*

## 2. Creating a lead stage

Click **New**. The form title is **Create Lead Stage**.

| Field | Description |
| --- | --- |
| Status Name | Required. Name of the stage. |
| Probability | Required. Default probability percentage for this stage. |
| Status Order | Position in the pipeline. The form suggests the next order. |
| Stage Type | **Open** ,  **Converted**  or  **Lost** . Open stages form the pipeline; Converted and Lost are where a lead ends. Only one stage can be Converted: saving another stage as Converted turns the previous one into an Open stage. Converted and Lost stages are always placed last, so the order field is hidden for them. |

**Save** stores the stage and closes the form. **Save & New** stores it and opens a blank form.

On a lead, the pipeline ends with a single **Closed** step. It opens a dialog where the user chooses **Convert** or **Lost**. Lost asks for a reason from the list kept in [Lost Reasons](/crm/functional/v1.0/settings/lost-reasons). A Lost stage must exist for the Lost choice to work.

![Create Lead Stage form with Status Name, Probability, Status Order and Stage Type](../assets/shots/lead-stage-create.png)

*Create Lead Stage.*
