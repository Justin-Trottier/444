## **12\. Test Design for UC-12: Pay for Attendance**

**Objective:** Verify that authorized users can pay for conference attendance and receive a valid ticket upon successful transaction.

### **Functional Test Scenarios**

| Test Case ID | Scenario | Preconditions | Steps | Expected Result |
| :---- | :---- | :---- | :---- | :---- |
| **TC-27** | **Successful Ticket Purchase** | User is authorized/registered; Valid credit card available. | 1\. User selects "Attend Conference". 2\. Enter valid Credit Card details. 3\. Submit Payment. | 1\. Payment is processed successfully. 2\. Payment confirmation is stored in the system. 3\. A **ticket** is generated and sent to the user. |
| **TC-28** | **Payment Declined** | User is authorized; Credit card has insufficient funds. | 1\. User selects "Attend Conference". 2\. Enter card details. 3\. Submit Payment. | 1\. System/Gateway declines the transaction. 2\. **No ticket** is generated. 3\. Error message displayed to the user. |