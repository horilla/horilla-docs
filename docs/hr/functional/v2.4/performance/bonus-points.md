# **Bonus Points**

**Bonus Points** lists the points given to employees and is where you give them by hand. Open it from **Performance → Bonus Points**.

Go to **Performance → Bonus Points**.

![The bonus points list](media/bonus-points-list.png)

1. The search and Create
2. The table
3. The bonus points

Each row is one award: the employee, the number of points, and the reason in **Based On**. An administrator saw all nine awards on our workspace. A plain employee sees only their own awards (two for Ravi Menon), and a reporting manager sees the awards of the people who report to them (four for Sofia Rossi) and also gets the **Create** button. The rows shown here are curated sample data.

![The create bonus point form](media/bonus-point-create.png)

1. Employee
2. Bonus Points
3. Based On
4. Save

To give points by hand, click **Create**, pick the employee, enter the points and a reason. Saving adds the points to that employee's running balance, which also shows on the **Bonus Points** tab of their profile (read from the product code).

## **Automatic rules**

You can ask Horilla to award points by itself. The rules live in **Configuration → Bonus Point Settings**.

![The Bonus Point Settings tab with three rules](media/bonus-settings-list.png)

1. The tabs
2. Create
3. The rules
4. The Active switches
5. The actions

![The create bonus point setting form](media/bonus-setting-create.png)

1. Model
2. Applicable For
3. Bonus For
4. Field 1
5. Conditions
6. Field 2
7. Points
8. Active
9. Save

A rule has these parts:

- **Model** is what to watch: Objective or Key Result, and Task or Project when the Project app is installed.
- **Applicable For** is who gets the points: Owner, Members or Managers.
- **Bonus For** is Completing or Closing.
- **Field 1**, **Conditions** and **Field 2** compare the date it happened (Completion Date) with the record's End Date. "Completion Date <= End Date" means on or before the end date.
- **Points** is how many to give. **Active** switches the rule on or off.

**Only one combination worked as its name suggests.** We tested each one in a shell session on the earlier local copy, by saving an objective with the status Closed before its end date:

| Rule | What happened |
|---|---|
| Objective, **Owner**, **Closing** | The assigned employee got the points, once. Saving the objective again did not pay twice. |
| Objective, **Members**, Closing | Nothing was awarded. |
| Objective, **Managers**, Closing | The points went to the **assigned employee**, not to the manager. |
| Objective, Owner, **Completing** | Nothing can trigger it. Objectives have no "completed" status. It paid only when we forced a "completed" value into the database. |
| **Key Result**, Owner, Closing | Nothing was awarded. |

So use **Objective, Owner, Closing** for an automatic rule, and give anything else by hand. We did not click through these rules in the browser, only in a shell session. The three rules on the demo workspace (Task, Key Result and Objective) are shown as they were set up for the documentation.
