PHASE 1: REQUIREMENT ANALYSIS

Project Title: MediBook – Online Doctor Appointment Booking System

1. Introduction

MediBook is a modern, responsive, full-stack healthcare web application developed using the MERN Stack (MongoDB, Express.js, React.js and Node.js). The main purpose of this project is to simplify the process of finding medical specialists and booking doctor appointments online.

In traditional appointment booking systems, patients often need to contact clinics or hospitals manually to find suitable doctors and check their availability. This process may consume time and create difficulties in managing appointments.

MediBook provides a centralized online platform where patients can explore different medical specialties, search for doctors, view their qualifications and experience, check consultation fees, select appointment dates and time slots, and book appointments conveniently.

The application also provides appointment lookup and cancellation facilities using a unique booking reference and the patient's matching email address. Users do not need to create an account or log in to access these appointment management features.

The project uses React.js for the frontend, Node.js and Express.js for backend operations, and MongoDB with Mongoose for database management.

2. Problem Statement

Traditional doctor appointment booking processes are often manual and time-consuming. Patients may need to visit hospitals or contact clinics to obtain information about available doctors and appointment schedules.

Some common problems faced by patients include:

- Difficulty in finding doctors from different medical specialties.
- Lack of convenient access to doctor information.
- Difficulty in comparing doctors based on experience, ratings and consultation fees.
- Time-consuming appointment scheduling.
- Problems in checking available appointment dates and time slots.
- Possibility of duplicate appointment bookings.
- Difficulty in retrieving previously booked appointment information.
- Inconvenience in cancelling existing appointments.

Therefore, there is a need for an online system that simplifies doctor discovery, appointment booking and appointment management.

MediBook is developed to address these problems by providing an organized, responsive and user-friendly online appointment booking platform.

3. Proposed Solution

MediBook provides a web-based solution for finding doctors and managing medical appointments.

The application allows patients to access the website and explore different medical specialties. Users can search doctors by name, specialty, hospital or city and apply filters and sorting options to find suitable specialists.

After selecting a doctor, patients can choose an appointment date and available time slot. They can then enter their personal information and consultation reason to submit the booking.

The backend validates the submitted information and checks for duplicate appointments for the same doctor, date and time slot.

After successful booking, the application generates a unique booking reference code. Patients can use this reference along with their matching email address to retrieve their appointment information.

The system also provides appointment cancellation with a cancellation reason.

The application uses MongoDB for storing doctor details, appointment records and contact messages. It also provides a database health-check feature to display the current database connection status.

4. Objectives of the Project

The main objectives of the MediBook project are:

1. To develop a modern and responsive online doctor appointment booking system.
2. To provide a simple platform for discovering medical specialists.
3. To display doctor information, qualifications, experience and consultation fees.
4. To implement dynamic doctor searching functionality.
5. To provide specialty-based doctor filtering.
6. To allow sorting of doctors based on ratings, experience and consultation fees.
7. To simplify the appointment booking process.
8. To provide appointment date and time selection.
9. To implement client-side and server-side data validation.
10. To prevent duplicate appointment bookings.
11. To generate unique booking reference codes.
12. To provide appointment retrieval using booking reference and matching email.
13. To implement appointment cancellation functionality.
14. To store application information using MongoDB.
15. To develop RESTful APIs using Node.js and Express.js.
16. To provide a responsive user interface for desktop, tablet and mobile devices.
17. To implement database connectivity monitoring.
18. To improve the overall user experience through a simple and organized interface.

5. Scope of the Project

The scope of MediBook includes the following major areas:

5.1 Doctor Discovery

- Display different medical specialties.
- Provide a directory of available doctors.
- Display doctor names, qualifications and experience.
- Display hospital affiliations and consultation fees.
- Search doctors by name, specialty, hospital or city.
- Filter doctors based on medical specialization.
- Sort doctors based on ratings, experience and consultation fees.

5.2 Appointment Booking

- Allow users to select a preferred doctor.
- Provide appointment date selection.
- Display available time slots.
- Collect patient name, email and phone number.
- Collect the reason for consultation.
- Validate patient and appointment information.
- Prevent selection of past appointment dates.
- Prevent duplicate bookings for the same doctor and time slot.
- Generate a unique booking reference after successful booking.

5.3 Appointment Management

- Allow patients to retrieve appointment information.
- Require a booking reference and matching email address.
- Display appointment and doctor information.
- Display consultation fees and visit reasons.
- Allow patients to cancel appointments.
- Record the cancellation reason.
- Update the appointment status after cancellation.

5.4 Contact and Support

- Provide a Contact Us page.
- Collect user name and email address.
- Accept subject and message information.
- Store submitted contact messages in MongoDB.
- Provide frequently asked questions (FAQs).
- Display emergency medical helpdesk information.

5.5 Database Management

- Store doctor information.
- Store appointment information.
- Store contact messages.
- Manage database operations through Mongoose.
- Monitor MongoDB connectivity.
- Provide sample doctor records when the database is unavailable in demonstration mode.

5.6 Responsive User Interface

The website is designed to support different screen sizes, including:

- Desktop computers.
- Laptop computers.
- Tablets.
- Smartphones.

6. Main Modules of the System

6.1 Home Page Module

The Home page is the main entry point of the MediBook application.

It provides an introduction to the platform and allows users to navigate through different sections.

Main components include:

- Website introduction and hero section.
- Doctor search functionality.
- Popular medical specialties.
- Featured doctors.
- Platform benefits.
- Navigation menu.
- Footer information.

6.2 Doctor Directory Module

This module allows users to explore available medical specialists.

Features include:

- Dynamic doctor search.
- Search by doctor name.
- Search by specialty.
- Search by hospital or city.
- Specialty-based filtering.
- Sorting by patient ratings.
- Sorting by clinical experience.
- Sorting by consultation fees.
- Doctor profile information.

6.3 Appointment Booking Module

This module handles the appointment booking process.

The user selects a doctor and chooses a suitable appointment date and time.

The booking form collects:

- Patient Name.
- Patient Email.
- Patient Phone.
- Doctor ID.
- Appointment Date.
- Appointment Time.
- Reason for Consultation.

The application validates the submitted information on both the frontend and backend.

It also prevents past-date bookings and duplicate appointment slots.

6.4 Booking Confirmation Module

After successful appointment booking, the system generates a unique booking reference code.

The confirmation page displays important appointment information.

Main features include:

- Booking success message.
- Unique booking reference.
- Appointment details.
- Doctor information.
- Copy booking reference option.
- Navigation to the My Appointments page.

Example booking reference: MB-892415.

6.5 My Appointments Module

This module allows patients to retrieve and manage their appointments without creating an account.

Patients need to provide:

- Booking Reference.
- Matching Patient Email.

The system checks the provided information and retrieves the corresponding appointment record.

It also provides an option to cancel the appointment with a cancellation reason.

6.6 About Us Module

The About Us page provides information about the MediBook platform.

It includes:

- Introduction to MediBook.
- Mission and vision.
- Platform benefits.
- Information about the Clinical Advisory Board.
- Explanation of how MediBook works.

6.7 Contact Us Module

This module provides communication facilities for users.

It includes:

- Contact information.
- Contact form.
- Name and email fields.
- Subject and message fields.
- Frequently Asked Questions.
- Emergency medical helpdesk information.

Submitted contact messages are processed through the backend and stored in MongoDB.

6.8 Database Status Module

MediBook provides a database status indicator to display the current MongoDB connection condition.

The system uses a health-check API to report database connectivity.

This helps users understand whether the application is connected to MongoDB or operating in demonstration mode.

6.9 Demo Mode Module

The backend supports a demonstration mode when MongoDB credentials are not configured or the database service is unavailable.

In this mode, the server can continue running and provide sample doctor records for evaluating the user interface.

The application also informs users about the database connection status.

7. Medical Specialties

MediBook provides doctor information from the following eight medical specialties:

1. Cardiology
2. Neurology
3. Pediatrics
4. Orthopedics
5. Dermatology
6. Ophthalmology
7. General Medicine
8. Dentistry

The project includes 10 sample medical specialist records for demonstration and testing purposes.

8. Functional Requirements

Functional requirements describe the operations and services that the MediBook application should provide.

The main functional requirements are:

1. The system should display the homepage.
2. The system should display available medical specialties.
3. The system should display doctor information.
4. Users should be able to search doctors dynamically.
5. Users should be able to filter doctors by specialty.
6. Users should be able to sort doctor records.
7. Users should be able to view doctor details.
8. Users should be able to select appointment dates.
9. Users should be able to select available time slots.
10. The system should collect patient information.
11. The system should validate appointment details.
12. The system should prevent past-date appointments.
13. The system should prevent duplicate appointment bookings.
14. The system should generate unique booking reference codes.
15. Users should be able to retrieve appointments using reference and email.
16. Users should be able to view appointment information.
17. Users should be able to cancel appointments.
18. The system should record cancellation reasons.
19. Users should be able to submit contact messages.
20. The system should display MongoDB connection status.
21. The system should provide sample doctor records in demonstration mode.

9. Non-Functional Requirements

Non-functional requirements define the quality, performance and operational characteristics of the application.

9.1 Usability

The application should provide a simple, attractive and user-friendly interface. Users should be able to navigate through different pages without difficulty.

9.2 Performance

The system should process user requests and database operations efficiently. Doctor searching and appointment retrieval should provide appropriate responses.

9.3 Reliability

The application should validate submitted information and handle database connection problems gracefully.

9.4 Security and Privacy

The application should follow basic security and privacy practices.

- Sensitive configuration information should be stored in environment variables.
- Incoming information should be validated and sanitized.
- Appointment retrieval should require both booking reference and matching email.
- Public bulk access to patient appointment records should not be provided.

9.5 Maintainability

The frontend and backend should be organized into separate folders and modules so that future modifications and updates can be performed easily.

9.6 Compatibility

The website should support commonly used modern web browsers.

9.7 Responsiveness

The user interface should adapt to different screen sizes, including desktops, tablets and smartphones.

10. Hardware Requirements

The following hardware is recommended for development and execution:

Hardware| Requirement
Computer| Desktop or Laptop
RAM| Minimum 4 GB recommended
Processor| Modern dual-core or higher
Storage| Sufficient space for project files and dependencies
Internet| Required for online database connectivity and development resources

11. Software Requirements

Software| Technology / Version
Operating System| Windows / Linux / macOS
Runtime Environment| Node.js v18 or higher recommended
Package Manager| npm v9 or higher recommended
Frontend Framework| React 18
Build Tool| Vite 5
Routing| React Router v6
Styling| Tailwind CSS
Icons| Lucide React
Backend Runtime| Node.js
Backend Framework| Express.js
Database| MongoDB
Database ODM| Mongoose
API Architecture| RESTful APIs
Development Environment| Antigravity IDE
Version Control| Git
Code Repository| GitHub
Browser| Google Chrome or modern web browser

12. System Architecture Overview

MediBook follows a RESTful API-based Client-Server Architecture.

The application consists of three major layers:

12.1 Presentation Layer

The presentation layer is developed using React.js and Vite.

It is responsible for displaying web pages, collecting user information and providing interactive features.

12.2 Application Layer

The application layer is developed using Node.js and Express.js.

It handles API requests, input validation, appointment operations, contact form processing and database communication.

12.3 Database Layer

The database layer uses MongoDB with Mongoose ODM.

It manages the following main collections:

- Doctor
- Appointment
- ContactMessage

The frontend communicates with the backend through RESTful APIs, while the backend performs the required database operations.

13. Expected Outcome

The expected outcome of the MediBook project is a responsive, full-stack healthcare web application that simplifies the doctor appointment booking process.

The completed application provides:

- Doctor discovery and search.
- Specialty-based filtering.
- Doctor information display.
- Appointment date and time selection.
- Patient information collection.
- Appointment validation.
- Duplicate booking prevention.
- Unique booking reference generation.
- Appointment retrieval and cancellation.
- Contact message submission.
- MongoDB database connectivity monitoring.
- Demonstration mode with sample doctor information.

The system aims to make appointment scheduling more convenient and organized through an online platform.

14. Limitations of the Project

The current project has the following limitations:

1. User login and account registration are not required or implemented as part of the appointment workflow.
2. Appointment retrieval depends on the correct booking reference and matching email address.
3. The application does not perform real payment processing.
4. The platform does not provide medical diagnosis or medical advice.
5. Sample doctor information is provided for demonstration purposes.
6. Actual appointment availability depends on the records maintained by the application.

15. Conclusion

Requirement Analysis is the first phase of the MediBook project. It identifies the problems associated with traditional appointment booking systems and defines the requirements for developing an online solution.

This phase explains the project's introduction, problem statement, objectives, scope, system modules, functional requirements, non-functional requirements and technical requirements.

The analysis provides a clear understanding of what the application should achieve and how its major components will work together.

The information collected during this phase serves as the foundation for the next phase, Brainstorming and Ideation, where possible ideas, features and solutions are explored before planning the development process.
