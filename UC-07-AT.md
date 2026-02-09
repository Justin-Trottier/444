7\. **Test Design for UC-07: Accept Review Assignment**  
**Objective:** Verify that a referee can accept an assignment and that the system monitors the "3 reviewers per paper" rule, notifying the editor if the limit is exceeded.

### **Functional Test Scenarios**

| Test Case ID | Scenario | Preconditions | Steps | Expected Result |
| :---- | :---- | :---- | :---- | :---- |
| **TC-18** | **Successful Acceptance (Normal)** | Referee has an invitation; Paper currently has **0-2** accepted reviewers. | 1\. Referee logs in or clicks invitation link. 2\. Click **Accept** button. | 1\. Paper is added to Referee’s account. 2\. System updates reviewer count (Count ≤ 3). 3\. No violation alert is triggered. |
| **TC-19** | **Acceptance Exceeds Limit (Warning)** | Referee has an invitation; Paper already has **3** accepted reviewers. | 1\. Referee logs in or clicks invitation link. 2\. Click **Accept** button. | 1\. Paper is added to Referee’s account (now 4 reviewers). 2\. System detects count \> 3\. 3\. System **automatically notifies the Editor** of the excess assignment. |7