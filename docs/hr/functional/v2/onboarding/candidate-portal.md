# **Candidate Portal**

The **candidate portal** is the short wizard a new hire opens from the link in their invitation email. Finishing it creates their employee record.

## **The four steps**

The link in the invitation opens a short wizard with four steps. It needs no login, because the secret token in the link identifies the candidate. We ran it for a second candidate in the local test copy, and the six portal screenshots below come from that run.

![Portal step 1 Authentication with password and confirm password](media/portal-step1-login.png)

1. The four steps across the top
2. Password
3. The password rules
4. Confirm Password
5. Next Step

**Step 1: Login.** The candidate chooses a password. It must be at least 8 characters, not too like their personal details, not a common password and not all numbers.

![Portal step 2 Welcome Aboard with the candidate's name and email](media/portal-step2-profile.png)

1. The steps
2. The avatar
3. The candidate's name and email
4. Next Step

**Step 2: Profile Setup.** A welcome screen shows the candidate's name and email.

A warning from our test: in the Docker image, which runs several worker processes, **Next Step** on this screen sent us back to step 1 with the message "Please create your account first before continuing employee creation", many times in a row. The account made in step 1 is held in the memory of one worker. If candidates meet this, check how many workers the server runs, and tell your Horilla administrator. We got past it by creating the login account first from the server shell.

![Portal step 3 top section with name, phone, address and country](media/portal-step3-personal-top.png)

1. Name
2. Phone
3. Address
4. Country, State and Zip

![Portal step 3 bottom section with marital status, emergency contact and Next Step](media/portal-step3-personal-bottom.png)

1. Marital status and children
2. Emergency contact
3. Next Step

**Step 3: Personal Details.** The form is filled in with what Horilla already knows. The candidate adds anything missing: first and last name, phone (required), address, country, state, zip, date of birth, gender, qualification, experience, marital status, children and an emergency contact. **Submitting this step creates the Employee record** and signs the candidate in.

![Portal step 4 Bank Details with bank, address and codes](media/portal-step4-bank.png)

1. Bank name and account number
2. Branch and address
3. Country, state and city
4. The bank codes
5. Finish Onboarding

**Step 4: Bank Details.** The candidate enters the bank name, account number, branch, address, country, state, city and bank code #1 (required) and #2. Click **Finish Onboarding**.

![Welcome Aboard page](media/portal-welcome-aboard.png)

1. The final page

*It reads "Welcome Aboard! Hey there, welcome to our team."*

The wizard ends on a **Welcome Aboard** page. The link can be used only once from start to finish. If the candidate stops part way, they continue from where they left off.

## **What happens after the portal**

After the last step:

- The candidate has an **Employee** record, linked to the opening's department, job position and company, with the joining date carried over, and an active login.
- Documents they already uploaded in Recruitment are copied to the employee (read from the product code).
- The candidate is marked as converted, and their tasks show on the employee's Onboarding tab.

**Allocations create a placeholder.** If you open **Allocations** for a candidate before they finish the portal, Horilla quietly creates an employee record for them with the login switched off. This is useful for setting up leave and pay in advance. But in our test, a candidate who already had a placeholder could not complete the portal: step 3 answered "Employee with email id already exists" and then showed a *Page not found* error. Do the allocations after the candidate has finished the portal, or remove the placeholder first.

Moving a candidate into the final stage records their onboarding end date (read from the product code; we did not run it).
