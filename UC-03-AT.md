## **3\. Test Design for UC-03: Change Password**

**Objective:** Verify that a logged-in user can update their password and that the new password is persisted in the database.

### **Functional Test Scenarios**

| Test Case ID | Scenario | Preconditions | Steps | Expected Result |
| :---- | :---- | :---- | :---- | :---- |
| **TC-08** | **Successful Password Change** | User is logged in. | 1\. Navigate to "Change Password" feature. 2\. Enter new password: NewPass456\! (meets standards). 3\. Confirm/Submit. | 1\. System validates password strength. 2\. Password is updated in the database. 3\. Success message is displayed. |
| **TC-09** | **Change to Weak Password** | User is logged in. | 1\. Navigate to "Change Password" feature. 2\. Enter weak password: password. 3\. Submit. | 1\. System validates password strength. 2\. Update is rejected. 3\. User is informed of violation (e.g., "Password too weak"). |