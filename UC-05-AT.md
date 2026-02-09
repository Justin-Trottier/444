## **5\. Test Design for UC-05: Save Draft Submission**

**Objective:** Verify that authors can save their progress at any stage, provided the data entered so far is valid.

### **Functional Test Scenarios**

| Test Case ID | Scenario | Preconditions | Steps | Expected Result |
| :---- | :---- | :---- | :---- | :---- |
| **TC-14** | **Save Valid Draft** | User is in the submission form. | 1\. Enter valid Title and Author Name. 2\. Leave Abstract blank (incomplete but valid). 3\. Click **Save** button. | 1\. System checks validity of entered fields. 2\. Draft information is saved to the database. 3\. User is notified of successful save. |
| **TC-15** | **Save Draft with Invalid Data** | User is in the submission form. | 1\. Enter valid Title. 2\. Enter an **invalid email format** (e.g., author\_at\_gmail) in the contact info. 3\. Click **Save** button. | 1\. System checks validity and finds a violation. 2\. Save action is blocked. 3\. Error message displayed: "Invalid email address". |