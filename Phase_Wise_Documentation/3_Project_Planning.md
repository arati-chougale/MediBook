Phase 3: Project Planning

1. Introduction

Project planning is an important phase in the development of the MediBook – Online Doctor Appointment Booking System. It defines the project objectives, development activities, required resources, modules, implementation sequence, and testing strategy.

The main purpose of this phase is to organize the development process and ensure that all major requirements are considered before implementation.

2. Project Objectives

The main objectives of project planning are:

- To develop a responsive online doctor appointment booking platform.
- To provide an easy way for patients to find medical specialists.
- To display doctor details, qualifications, experience, and consultation fees.
- To allow patients to book appointments by selecting an available date and time.
- To prevent duplicate appointment bookings for the same doctor and time slot.
- To provide appointment lookup and cancellation facilities.
- To store appointment and contact information in MongoDB.
- To create a simple and user-friendly interface.

3. Project Development Approach

The project follows a modular and iterative development approach. The complete system is divided into smaller modules, and each module is developed and checked as part of the overall application.

The development process includes:

1. Requirement analysis
2. Brainstorming and ideation
3. Project planning
4. System design
5. Frontend and backend development
6. Database integration
7. Testing and final documentation

This approach helps organize the work and makes it easier to identify and correct errors during development.

4. Project Scope Planning

The scope of the MediBook project includes the following functionalities:

- Home page with information about the platform.
- Doctor directory with search and filtering options.
- Doctor details and availability information.
- Online appointment booking.
- Appointment confirmation with a unique booking reference.
- Appointment lookup using booking reference and email.
- Appointment cancellation with a cancellation reason.
- Contact form for user queries.
- Database connection status information.
- Responsive design for desktop, tablet, and mobile devices.

The project is designed as an appointment management platform. It does not include real online payment processing or provide medical diagnosis and treatment advice.

5. Work Breakdown Structure (WBS)

The project is divided into the following major activities.

5.1 Requirement Analysis

- Identify the problem and proposed solution.
- Understand patient requirements.
- Identify functional and non-functional requirements.
- Define project objectives and scope.

5.2 Brainstorming and Ideation

- Generate possible project features.
- Select the most useful features.
- Identify suitable technologies.
- Decide the main application modules.

5.3 Project Planning

- Prepare the development sequence.
- Identify resources and tools.
- Divide the project into modules.
- Plan testing and documentation activities.

5.4 Project Design

- Design the system architecture.
- Prepare frontend page layouts.
- Plan database collections and relationships.
- Define REST API endpoints.
- Design user navigation and application workflow.

5.5 Project Development

- Develop the React frontend.
- Develop the Node.js and Express.js backend.
- Create MongoDB models and collections.
- Integrate frontend and backend.
- Implement validation and appointment management.
- Add responsive styling.

5.6 Testing and Documentation

- Test individual modules.
- Test API functionality.
- Test database connectivity.
- Check appointment booking and conflict prevention.
- Correct errors and prepare project documentation.

6. Module-Wise Task Planning

Module| Planned Activities
Home| Create the landing page and display platform information.
Doctor Directory| Display doctors with search, filter, and sorting options.
Appointment Booking| Collect patient details and book appointments.
Appointment Management| Retrieve and cancel appointments.
Contact| Accept and store user queries.
Database Status| Display the current database connection status.
Backend API| Handle requests, validation, and application logic.
Database| Store doctor, appointment, and contact records.

7. Development Sequence

The following sequence represents the planned order of development activities.

1. Set up the project structure.
2. Configure the React frontend using Vite.
3. Configure the Node.js and Express.js backend.
4. Connect the backend with MongoDB using Mongoose.
5. Create database models for doctors, appointments, and contact messages.
6. Develop the home page and common UI components.
7. Develop the doctor directory and search functionality.
8. Implement appointment booking and backend validation.
9. Implement appointment lookup and cancellation.
10. Develop the contact form.
11. Integrate all frontend pages with backend APIs.
12. Test the complete application and fix errors.

8. Resource Planning

8.1 Hardware Requirements

- Computer or laptop for development.
- Minimum 4 GB RAM recommended.
- Internet connection.
- Smartphone or browser for responsive testing.

8.2 Software Requirements

Software / Technology| Purpose
Visual Studio Code or compatible IDE| Writing and editing code
Node.js| Running the backend
npm| Managing dependencies
React.js| Developing the frontend
Vite| Frontend development environment
Express.js| Creating backend APIs
MongoDB| Storing application data
Mongoose| Database object modeling
Tailwind CSS| Styling the user interface
Git and GitHub| Version control and source code management
Web Browser| Running and testing the application

9. Technology Planning

The MERN stack was selected for developing the application.

- MongoDB: Stores doctor details, appointment records, and contact messages.
- Express.js: Handles backend routes and HTTP requests.
- React.js: Creates interactive frontend pages and components.
- Node.js: Provides the server-side runtime environment.
- Vite: Supports frontend development and building.
- Tailwind CSS: Provides responsive styling.
- Mongoose: Helps define database schemas and interact with MongoDB.

The application uses RESTful APIs for communication between the frontend and backend.

10. Database Planning

The application uses the following main database models:

10.1 Doctor Collection

Stores doctor information such as:

- Doctor name
- Specialty
- Qualifications
- Experience
- Hospital affiliation
- Consultation fees
- Available days
- Rating and other profile information

10.2 Appointment Collection

Stores appointment-related information such as:

- Patient name
- Patient email
- Patient phone number
- Doctor ID
- Appointment date
- Appointment time
- Reason for visit
- Booking reference
- Appointment status
- Cancellation reason, when applicable

10.3 ContactMessage Collection

Stores contact form information such as:

- User name
- Email address
- Subject
- Message
- Submission details

11. API Planning

The backend provides REST API endpoints for communication with the frontend.

Method| Endpoint| Purpose
GET| /api/health| Check server and database status
GET| /api/doctors| Retrieve doctor records
GET| /api/doctors/:id| Retrieve a specific doctor
POST| /api/appointments| Create a new appointment
POST| /api/appointments/lookup| Retrieve an appointment
POST| /api/appointments/cancel| Cancel an appointment
POST| /api/contact| Submit a contact message

These APIs help maintain communication between the client and server.

12. Testing Strategy Planning

Testing is planned to verify that each module works correctly.

The following testing activities are included:

12.1 Unit Testing

Individual components and backend functions are checked separately.

12.2 Integration Testing

Frontend pages, backend APIs, and database operations are checked together.

12.3 Functional Testing

Important features such as doctor search, appointment booking, appointment lookup, and cancellation are checked.

12.4 Validation Testing

Patient details, email format, phone number, appointment date, and required fields are validated.

12.5 Responsive Testing

The application layout is checked on desktop, tablet, and mobile screen sizes.

12.6 Error Handling Testing

The application is checked for invalid inputs, unavailable database connections, and appointment time conflicts.

13. Risk Management

Possible project risks and their solutions are identified during planning.

Risk| Mitigation
MongoDB connection failure| Provide database connection status and demo-mode fallback data.
Duplicate appointment booking| Validate appointment availability on the backend.
Invalid patient information| Apply frontend and backend validation.
Server errors| Implement error handling and appropriate responses.
Responsive layout problems| Test the application on different screen sizes.
Dependency or configuration issues| Maintain configuration files and environment examples.
Loss of source code changes| Use Git and GitHub for version control.

14. Project Quality Planning

The following quality factors are considered:

- Usability: The interface should be simple and easy to understand.
- Reliability: Important operations should work correctly.
- Performance: Pages and API requests should respond efficiently.
- Security: Sensitive configuration values should be stored in environment variables.
- Maintainability: Code should be organized into separate components, routes, and models.
- Compatibility: The application should work on commonly used modern browsers.
- Responsiveness: The layout should adjust to different screen sizes.

15. Version Control Planning

Git and GitHub are used to maintain the project source code.

Version control helps to:

- Maintain the project code in a central repository.
- Track changes made during development.
- Maintain a history of updates.
- Support backup and recovery of source code.
- Organize project files and documentation.

The project source code is maintained in the MediBook GitHub repository.

16. Expected Deliverables

The expected project deliverables include:

1. Responsive MediBook frontend application.
2. Node.js and Express.js backend.
3. MongoDB database integration.
4. Doctor directory and search functionality.
5. Appointment booking module.
6. Appointment lookup and cancellation module.
7. Contact support module.
8. REST API implementation.
9. Source code maintained in GitHub.
10. Phase-wise project documentation.

17. Assumptions and Constraints

Assumptions

- Users have access to an internet connection.
- The application is accessed through a modern web browser.
- Doctor information is available in the application database or sample data.
- Users provide valid contact details while booking appointments.

Constraints

- The application requires a working backend for database operations.
- Database features depend on MongoDB availability.
- Demo Mode uses sample data when the database is unavailable.
- The application does not process real online payments.
- The application is not intended to replace professional medical consultation.

18. Conclusion

The project planning phase defines the development activities, modules, resources, database requirements, API structure, testing strategy, and possible risks of the MediBook system.

Proper planning provides a clear direction for the design and development phases. It also helps organize the project into manageable tasks and supports the development of a reliable, responsive, and user-friendly online doctor appointment booking system.
