
## **9\. Test Design for UC-09: Make Decision**

**Objective:** Verify that the Editor can only make a final decision when all three reviews are complete, and that the decision is correctly communicated to the author.

### **Functional Test Scenarios**

| Test Case ID | Scenario | Preconditions | Steps | Expected Result |
| :---- | :---- | :---- | :---- | :---- |
| **TC-22** | **Make Decision (All Reviews Ready)** | Paper has **3 completed review forms**. | 1\. Editor views paper details. 2\. Select decision: **Accept** or **Reject**. 3\. Confirm decision. | 1\. Decision is saved in database. 2\. Notification/Email sent to Author with the result. |
| **TC-23** | **Decision Blocked (Incomplete Reviews)** | Paper has only **1 or 2 completed review forms**. | 1\. Editor views paper details. 2\. Attempt to make a decision. | 1\. The "Make Decision" option is disabled or hidden. 2\. System prevents decision submission until all 3 forms are ready. |