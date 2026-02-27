## **12\. Test Design for UC-12: Pay for Attendance**

**Objective:** Verify that authorized users can pay for conference attendance and receive a valid ticket upon successful transaction.

### **Functional Test Scenarios**

| Test Case ID | Scenario | Preconditions | Steps | Expected Result |
| :---- | :---- | :---- | :---- | :---- |
| **TC-27** | **Successful Ticket Purchase** | User is authorized/registered; Valid credit card available. | 1\. User selects "Attend Conference". 2\. Enter valid Credit Card details. 3\. Submit Payment. | 1\. Payment is processed successfully. 2\. Payment confirmation is stored in the system. 3\. A **ticket** is generated and sent to the user. |
| **TC-28** | **Payment Declined** | User is authorized; Credit card has insufficient funds. | 1\. User selects "Attend Conference". 2\. Enter card details. 3\. Submit Payment. | 1\. System/Gateway declines the transaction. 2\. **No ticket** is generated. 3\. Error message displayed to the user. |
| **TC-29** | **Retry After Decline** | User is authorized; First payment attempt was declined. | 1\. Retry payment with valid card details. 2\. Submit Payment. | 1\. Payment succeeds. 2\. Ticket is sent by email with PDF attachment. |
| **TC-30** | **Duplicate Purchase Blocked** | User already purchased a ticket. | 1\. User selects "Attend Conference". 2\. Submit Payment. | 1\. System blocks the purchase. 2\. "Already registered" message is displayed. |
| **TC-31** | **Ticket Resend** | User has completed purchase. | 1\. User requests ticket resend. | 1\. Ticket email is resent. |
| **TC-32** | **Payment Confirmation Stored** | User submits valid payment. | 1\. Complete payment. | 1\. Payment gateway transaction ID is stored as confirmation. |
| **TC-33** | **Currency Enforcement** | User attempts to submit payment in non-USD currency. | 1\. Submit payment with non-USD currency. | 1\. Payment is rejected or normalized to USD with user-visible confirmation. |
