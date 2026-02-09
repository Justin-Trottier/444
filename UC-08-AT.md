## **8\. Test Design for UC-08: Submit Review**

**Objective:** Verify that referees can submit their evaluations and that the system validates the form (no blank fields) before saving.

### **Functional Test Scenarios**

| Test Case ID | Scenario | Preconditions | Steps | Expected Result |
| :---- | :---- | :---- | :---- | :---- |
| **TC-20** | **Successful Review Submission** | Referee has accepted the paper. | 1\. Select assigned paper. 2\. Fill all fields (Scores, Comments). 3\. Click **Submit**. | 1\. System validates no fields are blank. 2\. Review is saved in database. 3\. Review is sent to the Editor. |
| **TC-21** | **Submission with Blank Fields** | Referee has accepted the paper. | 1\. Select assigned paper. 2\. Fill scores but leave **Comments** blank. 3\. Click **Submit**. | 1\. System validates form and finds blank field. 2\. Submission is blocked. 3\. Error message displayed: "All fields are required" |