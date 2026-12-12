Phase 5: Project Development

1. Introduction

The development phase is the implementation stage of the MediBook – Online Doctor Appointment Booking System.

In this phase, the system design and project requirements are converted into a working web application using the MERN stack.

The application is developed with React.js for the frontend, Node.js and Express.js for the backend, and MongoDB for database management.

2. Development Environment Setup

The development environment was prepared using the following technologies and tools:

Technology / Tool| Purpose
React.js| Frontend development
Vite| Frontend development environment
Node.js| Server-side runtime
Express.js| Backend development
MongoDB| Database management
Mongoose| Database connectivity and modeling
Tailwind CSS| User interface styling
React Router| Page navigation
Lucide React| Icons
GitHub| Source code management
Web Browser| Application testing

The project was organized into separate frontend and backend directories.

3. Project Structure

The project follows a modular folder structure.

MediBook/
│
├── client/
│   ├── public/
│   ├── src/
│   │   ├── components/
│   │   │   ├── Navbar.jsx
│   │   │   ├── Footer.jsx
│   │   │   ├── DoctorCard.jsx
│   │   │   ├── SpecialtyCard.jsx
│   │   │   ├── DatabaseStatusBadge.jsx
│   │   │   └── LoadingSpinner.jsx
│   │   │
│   │   ├── pages/
│   │   │   ├── Home.jsx
│   │   │   ├── FindDoctors.jsx
│   │   │   ├── BookAppointment.jsx
│   │   │   ├── MyAppointments.jsx
│   │   │   ├── AboutUs.jsx
│   │   │   └── ContactUs.jsx
│   │   │
│   │   ├── services/
│   │   │   └── api.js
│   │   │
│   │   ├── data/
│   │   │   └── fallbackData.js
│   │   │
│   │   ├── App.jsx
│   │   ├── main.jsx
│   │   └── index.css
│   │
│   └── package.json
│
├── server/
│   ├── config/
│   │   └── db.js
│   │
│   ├── models/
│   │   ├── Doctor.js
│   │   ├── Appointment.js
│   │   └── ContactMessage.js
│   │
│   ├── routes/
│   │   ├── health.js
│   │   ├── doctors.js
│   │   ├── appointments.js
│   │   └── contact.js
│   │
│   ├── data/
│   │   └── sampleDoctors.js
│   │
│   ├── seed.js
│   ├── server.js
│   └── package.json
│
├── package.json
└── README.md

4. Frontend Development

The frontend was developed using React.js and Tailwind CSS.

React components were used to create reusable interface elements. React Router was used to navigate between different pages.

4.1 Navigation Bar

The navigation bar provides links to the main application pages.

It includes:

- Home
- Find Doctors
- My Appointments
- About Us
- Contact Us
- Database connection status

4.2 Home Page

The Home page provides an introduction to MediBook.

Main features include:

- Platform introduction.
- Doctor search access.
- Medical specialty sections.
- Appointment booking access.
- Healthcare-related information.

4.3 Doctor Directory

The Find Doctors page displays available medical specialists.

Implemented features include:

- Search by doctor name.
- Search by specialty.
- Search by hospital and city.
- Filter by medical specialty.
- Sort by ratings.
- Sort by clinical experience.
- Sort by consultation fees.

Doctor cards display profile information, qualifications, experience, hospital affiliation, consultation fee, and available days.

4.4 Appointment Booking Page

The appointment booking page allows users to submit their appointment details.

The form collects:

- Patient name.
- Email address.
- Phone number.
- Doctor selection.
- Appointment date.
- Appointment time.
- Reason for visit.

The form validates the information before submitting the request to the backend.

4.5 My Appointments Page

This page allows patients to retrieve and manage their appointments.

Implemented features include:

- Booking reference input.
- Email verification through matching email.
- Appointment detail display.
- Cancellation option.
- Cancellation reason submission.

No account registration or login is required for this appointment workflow.

4.6 About Us Page

The About Us page provides information about the MediBook platform, its purpose, and its services.

4.7 Contact Us Page

The Contact Us page provides a form through which users can submit questions and messages.

It also includes FAQs and emergency medical helpdesk information.

5. Backend Development

The backend was developed using Node.js and Express.js.

It handles application requests, performs validation, communicates with MongoDB, and returns responses to the frontend.

5.1 Server Configuration

The server configuration includes:

- Express application setup.
- Middleware configuration.
- CORS configuration.
- Environment variable loading.
- API route registration.
- Error handling.
- Server startup configuration.

5.2 Database Connection

MongoDB connectivity is managed using Mongoose.

The database configuration file handles the connection process and database availability.

If the database is unavailable, the application can continue serving sample doctor information through Demo Mode.

5.3 Doctor Routes

Doctor routes handle requests related to medical specialists.

Main operations include:

- Retrieving all doctors.
- Retrieving a specific doctor.
- Searching doctor records.
- Filtering doctor information by specialty.

5.4 Appointment Routes

Appointment routes manage the appointment booking process.

Main operations include:

- Creating appointments.
- Validating patient details.
- Checking appointment availability.
- Preventing duplicate bookings.
- Retrieving appointments.
- Cancelling appointments.

5.5 Contact Routes

The contact route receives user messages and stores them in the ContactMessage collection.

5.6 Health Route

The health route provides the "/api/health" endpoint.

It reports the server and MongoDB connection status so that the frontend can display the current database state.

6. Database Development

MongoDB was selected to store application information.

Mongoose is used to define schemas and interact with database collections.

The application uses three main models.

6.1 Doctor Model

The Doctor model stores:

- Doctor name.
- Specialty.
- Qualifications.
- Experience.
- Hospital information.
- City.
- Consultation fee.
- Rating.
- Available days.

6.2 Appointment Model

The Appointment model stores:

- Patient information.
- Doctor reference.
- Appointment date.
- Appointment time.
- Visit reason.
- Unique booking reference.
- Appointment status.
- Cancellation reason.

An appropriate database index is used to support appointment conflict prevention.

6.3 ContactMessage Model

The ContactMessage model stores:

- Sender name.
- Email address.
- Subject.
- Message.
- Submission timestamp.

7. API Development

RESTful APIs were developed to connect the frontend with the backend.

Method| Endpoint| Functionality
GET| /api/health| Check server and database status
GET| /api/doctors| Get doctor records
GET| /api/doctors/:id| Get a specific doctor
POST| /api/appointments| Book an appointment
POST| /api/appointments/lookup| Retrieve appointment
POST| /api/appointments/cancel| Cancel appointment
POST| /api/contact| Submit contact message

The frontend uses a common API service file to communicate with the backend.

8. Appointment Booking Implementation

The appointment booking module is one of the main features of MediBook.

The implementation process includes:

1. Patient selects a doctor.
2. Patient enters personal details.
3. Patient selects an appointment date.
4. Patient selects an available time slot.
5. Frontend validates the form.
6. Appointment details are sent to the backend.
7. Backend validates the request.
8. Backend checks for an existing appointment conflict.
9. Valid appointment details are stored in MongoDB.
10. A unique booking reference is generated.
11. Confirmation information is returned to the frontend.

If the selected slot is unavailable, the system returns an appropriate conflict response instead of creating a duplicate appointment.

9. Appointment Lookup and Cancellation Implementation

Appointment Lookup

The lookup feature allows patients to retrieve their booking information.

The patient provides:

- Booking reference.
- Matching email address.

The backend verifies the supplied information and returns the matching appointment details.

Appointment Cancellation

The cancellation feature allows patients to request cancellation of an existing appointment.

The system:

1. Verifies the booking reference and email.
2. Checks the appointment record.
3. Accepts the cancellation reason.
4. Updates the appointment status.
5. Returns the result to the frontend.

10. Doctor Search and Filtering Implementation

The doctor directory provides search and filtering functionality.

Users can search doctors using:

- Doctor name.
- Medical specialty.
- Hospital name.
- City.

Users can also filter doctors by specialty and sort the displayed records according to ratings, experience, and consultation fees.

This helps users find relevant specialists more easily.

11. Contact Form Implementation

The Contact Us module collects messages from users.

The implementation includes:

1. Displaying the contact form.
2. Accepting user details.
3. Validating required fields.
4. Sending the information to the backend.
5. Storing the message in MongoDB.
6. Displaying an appropriate response.

12. Frontend and Backend Integration

The frontend and backend communicate through HTTP requests using REST APIs.

The integration process includes:

- Connecting React pages to backend endpoints.
- Sending form data to the server.
- Receiving JSON responses.
- Displaying doctor records.
- Showing booking confirmation.
- Displaying validation and error messages.
- Retrieving and cancelling appointments.
- Checking database connectivity.

A Vite development proxy is configured to forward API requests to the backend during development.

13. Validation and Error Handling

Validation is implemented on both the frontend and backend.

Important validation checks include:

- Required field validation.
- Email format validation.
- Phone number validation.
- Appointment date validation.
- Doctor selection validation.
- Appointment time conflict checking.
- Booking reference verification.

The application also handles errors such as:

- Invalid input.
- Missing appointment records.
- Duplicate appointment slots.
- Database connection failure.
- Server errors.

Appropriate messages are displayed to help users understand the result of their actions.

14. Responsive Design Implementation

The application uses Tailwind CSS to create a responsive user interface.

The layout is designed to work on:

- Desktop computers.
- Tablets.
- Mobile devices.

Responsive layouts, flexible components, readable text, and suitable spacing improve usability across different screen sizes.

15. Demo Mode Implementation

The application includes a fallback mechanism for database connection problems.

When MongoDB is unavailable:

- The backend can continue running.
- Sample doctor records are provided.
- The frontend displays database connection information.
- Users are informed that the database is disconnected.

Demo Mode supports viewing sample doctor information, but database-dependent appointment and contact operations require a working database connection.

16. Application Execution

The project uses npm to install dependencies and execute the frontend and backend.

Backend Setup

cd server
npm install

Configure the required environment variables in the server ".env" file.

Frontend Setup

cd client
npm install

Database Seeding

cd server
npm run seed

The seed script is used to insert sample doctor records into the database.

Running the Application

The project can be started from the root directory using:

npm install
npm run dev

Alternatively, the backend and frontend can be started separately using their respective npm scripts.

During development, the backend uses port 5000 and the Vite frontend uses port 5173 by default, subject to configuration.

17. Source Code Management

GitHub is used to maintain the project source code.

The MediBook repository contains:

- Frontend source code.
- Backend source code.
- Configuration examples.
- Project README.
- Development files.

Version control helps maintain the source code and track project updates.

Sensitive environment variables and database credentials should not be shared publicly.

18. Development Challenges and Solutions

Challenge| Solution
Database connection problems| Added database health checking and Demo Mode fallback.
Duplicate appointment requests| Added backend validation and appointment conflict prevention.
Handling invalid form data| Implemented frontend and backend validation.
Managing multiple application pages| Used React Router and reusable components.
Frontend and backend communication| Implemented REST APIs and a common API service.
Responsive interface design| Used Tailwind CSS responsive utilities.
Missing doctor images| Added image fallback using initials or SVG.

19. Development Outcome

The development phase resulted in a full-stack online doctor appointment booking application.

The implemented system provides:

- Responsive healthcare website interface.
- Doctor directory with search and filtering.
- Doctor information display.
- Appointment booking.
- Unique booking reference generation.
- Appointment lookup.
- Appointment cancellation.
- Contact form.
- MongoDB database integration.
- Database health status.
- Demo Mode with sample doctor information.

20. Conclusion

The development phase converted the MediBook project design into a working full-stack web application.

React.js, Node.js, Express.js, and MongoDB were integrated to provide doctor search, appointment booking, appointment management, and contact support functionalities.

The modular structure, validation mechanisms, responsive interface, and database fallback support make the application easier to use and maintain.
