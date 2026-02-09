## **2\. Test Design for UC-02: Log In**

**Objective:** Verify that only users with valid credentials stored in the database can access the system.

### **Functional Test Scenarios**

| Test Case ID | Scenario | Preconditions | Steps | Expected Result |
| :---- | :---- | :---- | :---- | :---- |
| **TC-05** | **Successful Login (Happy Path)** | User validUser exists with password Pass123\!. | 1\. Navigate to Login page. 2\. Enter Username: validUser. 3\. Enter Password: Pass123\!. 4\. Click Login. | 1\. System verifies credentials match database. 2\. User is redirected to their **Home Page**. |
| **TC-06** | **Invalid Password** | User validUser exists. | 1\. Enter Username: validUser. 2\. Enter Password: WrongPass. 3\. Click Login. | 1\. System compares credentials and finds mismatch. 2\. Access is denied. 3\. Error message displayed (e.g., "Invalid Credentials"). |
| **TC-07** | **Unregistered Username** | User unknownUser does not exist. | 1\. Enter Username: unknownUser. 2\. Enter any password. 3\. Click Login. | 1\. System searches database and finds no match. 2\. Access is denied. 3\. Error message displayed. |