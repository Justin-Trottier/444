## **10\. Test Design for UC-10: Generate Schedule**

**Objective:** Verify that the system successfully executes the scheduling algorithm, generates the output in the required format (HTML), and distributes it to the correct stakeholders.

### **Functional Test Scenarios**

| Test Case ID | Scenario | Preconditions | Steps | Expected Result |
| :---- | :---- | :---- | :---- | :---- |
| **TC-24** | **Successful Schedule Generation** | Administrator is logged in; Accepted papers exist in the system. | 1\. Navigate to Scheduling section. 2\. Click **Generate Schedule**. 3\. Confirm action. | 1\. System executes **Algorithm X**. 2\. Schedule is displayed in **HTML format**. 3\. Schedule is automatically sent to **authors** of accepted papers. |
| **TC-25** | **Generation with No Accepted Papers** | No papers have been accepted yet. | 1\. Navigate to Scheduling section. 2\. Click **Generate Schedule**. | 1\. System validates preconditions. 2\. Process is blocked or returns an empty schedule notification. 3\. No emails are sent. |