## **11\. Test Design for UC-11: Edit Schedule**

**Objective:** Verify that the Editor can manually override the generated schedule and that saving these changes publishes the official final version.

### **Functional Test Scenarios**

| Test Case ID | Scenario | Preconditions | Steps | Expected Result |
| :---- | :---- | :---- | :---- | :---- |
| **TC-26** | **Edit and Publish Final Schedule** | A draft schedule exists (generated via UC-10). | 1\. Editor selects a session in the schedule. 2\. Modify time or room allocation. 3\. Click **Update/Save**. | 1\. System saves changes to the database. 2\. The new schedule is marked as the **final version**. 3\. The updated schedule is announced on the CMS webpage. |