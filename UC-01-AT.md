## **1\. Test Design for UC-01: Register for Account**

**Objective:** Verify that the system correctly handles new user registration, enforcing email uniqueness and password security standards.

### **Functional Test Scenarios**

| Test Case ID | Scenario | Preconditions | Steps | Expected Result |
| :---- | :---- | :---- | :---- | :---- |
| **TC-01** | **Successful Registration (Happy Path)** | User is on the registration page; Email new.user@ualberta.ca does not exist in DB. | 1\. Enter valid email: new.user@ualberta.ca. 2\. Enter valid password (meets security standards). 3\. Submit form. | 1\. System validates email uniqueness and format. 2\. User data is stored in the database. 3\. User is redirected to the **Login Screen**. |
| **TC-02** | **Duplicate Email Registration** | User existing@ualberta.ca already exists in DB. | 1\. Enter existing@ualberta.ca. 2\. Enter valid password. 3\. Submit form. | 1\. System detects duplicate email. 2\. Registration is blocked. 3\. Error message displayed: "Email already registered". |
| **TC-03** | **Invalid Email Format** | None. | 1\. Enter invalid email: user\_at\_gmail.com (missing '@' or domain). 2\. Enter valid password. 3\. Submit form. | 1\. System validates format. 2\. Error message displayed: "Invalid email format". |
| **TC-04** | **Weak Password** | None. | 1\. Enter valid unique email. 2\. Enter weak password: 12345 (violates security standards). 3\. Submit form. | 1\. System checks against Password Security Standards. 2\. Error message displayed: "Password does not meet security requirements". |