**4\. Test Design for UC-04: Submit Manuscript**  
**Objective:** Verify that authors can successfully submit a manuscript and that the system enforces file format (PDF, Word, Latex) and size limits (7MB) as per the requirements.

### **Functional Test Scenarios**

| Test Case ID | Scenario | Preconditions | Steps | Expected Result |
| :---- | :---- | :---- | :---- | :---- |
| **TC-10** | **Successful Manuscript Submission** | User is logged in as Author. | 1\. Enter valid Author names, Affiliation, Abstract, and Keywords. 2\. Upload valid **PDF** file (e.g., 2MB). 3\. Click Submit. | 1\. System validates metadata and file format. 2\. Information is stored in the database. 3\. Success message displayed and user redirected to home page. |
| **TC-11** | **Upload Unsupported File Format** | User is logged in as Author. | 1\. Enter valid metadata. 2\. Upload a **.jpg** or **.txt** file. 3\. Click Submit. | 1\. System validates file format. 2\. Submission is blocked. 3\. Error message displayed: "Source files must be PDF, Word, or Latex". |
| **TC-12** | **Upload Oversized File (\>7MB)** | User is logged in as Author. | 1\. Enter valid metadata. 2\. Upload a valid PDF file sized **8MB**. 3\. Click Submit. | 1\. System checks file size against 7MB limit. 2\. Submission is blocked. 3\. Error message displayed regarding size limit. |
| **TC-13** | **Missing Required Fields** | User is logged in as Author. | 1\. Leave "Abstract" blank. 2\. Upload valid file. 3\. Click Submit. | 1\. System checks for blanks. 2\. Submission is blocked. 3\. Error message displayed indicating missing fields. |