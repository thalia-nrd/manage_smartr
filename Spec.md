Project Scope Document: ManageSmartr

1. Introduction
ManageSmartr is a web-based platform designed to replace the current email-driven process for ordering, tracking, and managing steel wall deliveries. It aims to provide a centralized, efficient, and transparent system for both clients and internal administrators.

2. Purpose & Goals
Purpose:
To create a dedicated web platform that simplifies and centralizes the ordering, tracking, and management of steel wall deliveries associated with specific client projects.
Goals:
Increase operational efficiency for administrators managing orders.


Reduce errors and ambiguities associated with email-based order tracking.


Improve client satisfaction through a clear, self-service interface for order placement and status tracking.


Streamline administrative oversight of project progress and delivery statuses.


Provide a single source of truth for project designs (PDFs) and order history.



3. Target Audience
Clients:
End customers (e.g., construction firms, contractors) who order steel walls for their projects.
Administrators (Internal):
Company personnel responsible for onboarding projects, managing PDFs, confirming orders, updating delivery statuses, and managing client accounts.
Employee (Internal):
Company employees like production workers and delivery personnel 
To update order status
To update delivery status
To update client status
Limited functionality only and smaller scope 


Types of Employee 
DRIVER
MANUFACTURER
SALES
Each of their view will be a single page with specific functionality

4. Key Features & Functionality
The platform will consist of two primary user views: Client View and Admin View.
4.1. Terminologies
Project: Represents a distinct construction job for a client. Each project has a name, total cost, address, and a defined set of required PDF design documents, etc


PDF Document: The primary unit managed within a project. Each PDF contains designs/blueprints for multiple steel walls (e.g., 5–15 walls/PDF). 
[DEV Note]: Its advised to consider PDF Document as its own entity with fields such as:
Created at 
Modified at:
Current Status
..etc


Wall: An individual steel wall design contained within a PDF.


Order: A request placed by a client (or Admin) to deliver a specific batch of PDFs (up to 5-10 per order).


Delivery: The fulfillment process for an Order, tracked through various statuses.





4.2. Admin View Functionality
Client Management
Create and manage client accounts.


Set/modify client status (e.g., ACTIVE, ON_HOLD, IN_ACTIVE).
ACTIVE = Client can place orders
ON_HOLD = Client needs to resolve payment issues to be able to order again
IN_ACTIVE = Project Inactive, all walls delivered. 
Employee (Internal) Management 
Create and manage all employee accounts.
Create new employee onboarding with specific fields.
Refer to Section 4.4 on Details of Employee (Internal) functionalities 


Onboard / Register Internal Employees with their
Employee name 
Employee email
Employee password
Employee duties
DRIVER, MANUFACTURER, SALES
Employee contact details (optional)
Project Management
Onboard clients with: 
Client Information, 
Client Name, 
Contact details
Email
Phone
Address


then onboard Project with 
Client Information
Project name 
Site address (or Delivery location)
Total project cost (in CAD) 
Total expected number of PDFs.
Each PDF should have a unique ID


Upload initial PDF(s) documents (of walls) for the project. 


View/manage all projects, PDFs, and orders.


PDF Management
Each PDF is going to have the following statuses
READY
All PDFs are initially ready when a client is onboarded
EDIT_REQUESTED
When client requests changes for a particular PDF
MODIFIED
You can further break this down to 2 other states: 
MODIFICATION_APPROVED 
When a client requested changes and the admin approved it
MODIFICATION_REJECTED
When a client requested changes and the admin rejected it
When the PDF gets updated based on the client’s modification request
If the client requests changes again, it will again move to “EDIT_REQUESTED” status. 
ORDER_PLACED
PDF that are placed for order
NEW
PDFs that were generated upon client request


View all PDFs (or walls) per project.


Handle client modification requests.


Upload updated PDFs and manage statuses.
Replacing Files: Admins need to be able to swap out an old PDF with a new, modified version.
Tracking Progress: Each PDF will have a label (status) showing where it is in the process (like "EDIT_REQUESTED", "MODIFIED","READY" etc).
Updating Labels: Admins need NOT to change these status labels directly, but the status of pdfs will be updated according to the action they take. Such as approve an edit request, reject it, or create a new pdf.
Order Management
Receive client delivery orders.


Confirm and update order statuses 
ORDER_PLACED
PDFs which are placed for order
ORDER_CONFIRMED
Admin approving order request
Order goes to manufacturing stage right after
Invoice is generated for this order at this stage. 
ORDER_REJECTED
Admin rejects the order request
All PDFs goes back to READY state
Can be rejected if modification requests are not possible / feasible.
ORDER_MANUFACTURING
Items being manufactured
ORDER_MANUFACTURED
Walls produced, still in the factory.
ORDER_DELIVERING
When the order is on its way to destination
ORDER_DELIVERED.
Counts towards project completion.


Place orders on the client's behalf.
Each order can only have an x amount of PDFs
X range from 5-10.


Re-orders / Adding Walls
Add new PDFs to a project and adjust progress calculation accordingly.
When new walls (or PDFs) are added or reordered, the overall percentages should be updated to account for the change
For example, initially 10 PDFs made 100% of the project, with 2 additional PDFs, 12 PDFs will now make 100% of the project.  
(See Section 4.3 - Checkout Process - for more details)
History & Reporting
View complete order history and access past invoices.


4.3. Client View Functionality
Authentication & Project Selection
Secure login.


Dashboard showing associated projects.


PDF Viewing & Management
View PDFs and their statuses.


PDF Detail View (PDF + metadata).


Submit change requests with descriptions.


Ordering Workflow
Select PDFs (between 5-10 per order) to place an order.


Kanban Board: 
For client side
Button (or other option) to view full pdf from any of the columns
For drag and drop PDFs between different columns of: 
READY
EDIT_REQUESTED
When client requests changes for a particular PDF
Once in this column, it's locked in here and the client cannot move the PDF to other columns.
Client writes his modification requests in a textbox specifying all details. \
Should have ability to attach pdf in the request 
MODIFIED
When the PDF gets updated based on the client’s modification request
If the client requests changes again, it will again move to “EDIT_REQUESTED” status. 
CART 
Client moves PDFs from either “Ready” or “Modified” column to this column
Button to confirm the PDFs in this column to be placed for order.
Once pressed, all PDFs from this column move to the ORDERED column. 
ORDERED
Can not move from this column to other columns anymore as this is placed for order (and waits confirmation by admin side)
Will show pending status on the pdfs that's placed in the order, and will be updated when the admin approves the order. 


Client can only place an order for PDFs (walls) if it’s either of the following statuses : 
READY 
MODIFIED (MODIFICATION_APPROVED )


Client CAN NOT place order for PDFs (walls) if it’s either of the following: 
EDIT_REQUESTED 
ORDERED
MODIFCATION_REJECTED


“New Request” button to send a request to ADMIN to create additional PDF (or walls)
Using this button client can either reorder or place new wall order
Upon submission PDF gets a “EDIT_REQUESTED” status
Submitting PDF is optional
Can also just submit a text request asking to create a new PDF with wall(s) in it
Will not affect overall % or $ of project until upon request
Will ONLY affect when admin approves request and PDF goes to “NEW” status
Checkout Process
Select delivery date (min. 10 days from order, unique).
Unique meaning no two delivery dates should be the same. 


Show metrics: percentages and or cost
Categorization
REMAINING
IN_CART
ORDERED


Show % for each Categorization
show $ for each Categorization


Toggle between percentage and cost.
Should show PIE chart or Percentage bar 


Submit order (only if client is in ACTIVE status).
If ON_HOLD, will be able to do everything including requesting to modify PDFs but not place an order.



Order Tracking
Track order statuses
(Refer to section 4.2 Order Management for the full list of order statuses)
Clients should be able to track order status both as a guest or upon login. 


View order history.


Guest Order Tracking
Public page to track order via Order ID.


Invoice History
View/download invoices for past orders.


Account Status
View status.
ACTIVE = Client can place orders
ON_HOLD = Client needs to resolve payment issues to be able to order again
IN_ACTIVE = Project Inactive, all walls delivered. 


Clients CAN NOT change their status by themselves, only ADMIN / SALES is allowed to do so. 


Display restriction message when client tries to place an order.

4.4. Employee (Internal):
Admin onboards / registers all internal employees
All employees should be able to login with pre-defined onboarded credentials (managed by admin)
UI should be mobile friendly as well


MANUFACTURER
To update ORDER status from ORDER_CONFIRMED to ORDER_MANUFACTURING to        ORDER_DELIVERING 
Option to select from orders list
Option to update status
Option to add text notes
DRIVER
To update ORDER status from ORDER_DELIVERING to ORDER_DELIVERED
Option to select from orders list
Option to update status
Option to add text notes


SALES
To update Client status between ACTIVE or ON_HOLD
Option to select from client list
Option to update status
Option to add text notes



4.5. Notifications (Email)
Client Notifications to be sent on the following events
PDF modification request
Approved and also
Rejected by admin


Order placed


Order confirmed


Delivery status change


Invoice generated
Invoice is generated when ADMIN confirms the order, 
NOT when the client submits an order.


Account status change (between ON_HOLD & ACTIVE)


Admin Notifications
When client places an order


Modification request received


Delivery status change


4.6. Invoicing
Auto-generate upon order confirmation. 


Downloadable in PDF format.


Includes: 
Order ID, 
client details, 
project, 
list of PDFs, 
dates, 
metrics etc. 



5. Logging 
Log event with time stamps and user information and the actions
Log events: 
When Admin onboards new client and/or projects
When PDF status changes ( either by admin or client )
When order status changes ( either by admin or employee) 
Etc
Logs should be saved in database

6. User Interface (UI) / User Experience (UX) Considerations
Kanban Board: 
For client side
For drag and drop PDFs between different columns of: 
READY
EDIT_REQUESTED
Option to view the requested modification 
MODIFIED
CART 
Client moves PDFs from either “Ready” or “Modified” column to this column
Can move it back to the “Ready” or “Modified” column as well.
Button to confirm the PDFs in this column to be placed for order.
Once pressed, all PDFS from this column moves to the ORDERED column. 
ORDERED
Can not move from this column to other columns anymore
Button (or other option) to view full pdf from any of the columns


Tabs: For Project Overview, PDF Management, Orders, History, Invoices etc


PDF Viewing: Use embedded viewer (e.g., react-pdf).


Responsive Design: Desktop only view for ADMIN & Clients.
Mobile friendly view as well for EMPLOYEE views


Clarity: Use clear status indicators and CTAs.



7. Technical Considerations
Platform: Next.js (React) (App Router)


PDF Storage: 
Cloud object storage ( Amazon S3 or Cloudflare R2 or Google Fire Store). 
Store metadata in DB.


Database: PostgreSQL/MySQL preferred


Background Jobs: For email (e.g., NodeMailer, SendGrid, Resend, etc)


Authentication: NextAuth.js or Clerk or Supabase. 
For 3rd Party auth libraries, user data should be saved / synced in Database


Other
You may use other libraries in NextJS to render certain components

8. Assumptions
Admin uploads initial PDFs.
May upload or update PDFs later. 


Walls are not individually managed—PDF is the core unit.


Payment is handled externally; Admin updates status.


Clients are added by Admin (no self-signup).


Total cost is determined on Project Onboarding



9. Out of Scope
Payment processing
= Handled by external personnel - SALES 


CAD editing tools
= PDF editing is done externally by ADMIN


Delivery Tracking
= Managed by Admin or  Employee (DRIVER)


Self-registration or profile editing
= Admin can register / modify users of the ManageSmartr Platform 


Analytics
Google Analytics




10. Open Questions & Areas for Discussion


Define email template content for Notification 
Define invoice template
Include BuildSmartr Company Name + Logo 
Include the project information 
Project Name 
Project Site address
Include Order details 
PDFs ordered (only the name of the pdfs that are ordered) 
Delivery date
Client name
Define folder structure in Cloud Storage (S3) 




11. Other Resources
Mind Map: 
https://drive.google.com/file/d/10NcHH7qkOVp4eC2Fp-kWb_pT9CWgHmNY/view?usp=sharing 



