## **6\. Test Design for UC-06: Assign Referee**

**Objective:** Verify that the Editor can assign reviewers and that the system strictly enforces the "maximum 5 papers per reviewer" rule.

### **Functional Test Scenarios**

| Test Case ID | Scenario | Preconditions | Steps | Expected Result |
| :---- | :---- | :---- | :---- | :---- |
| **TC-16** | **Successful Referee Assignment** | Editor is logged in; Referee reviewerA@test.com has **0-4** active assignments. | 1\. Select a submitted paper. 2\. Enter referee email: reviewerA@test.com. 3\. Confirm assignment. | 1\. System counts current assignments for reviewerA (Count \< 5). 2\. Invitation sent to referee. 3\. Success confirmation displayed. |
| **TC-17** | **Reviewer Workload Limit Exceeded** | Referee busy@test.com already has **5** assigned papers. | 1\. Select a submitted paper. 2\. Enter referee email: busy@test.com. 3\. Confirm assignment. | 1\. System counts assignments (Count \= 5). 2\. Assignment is blocked. 3\. System informs editor of violation (Reviewer has max papers). |