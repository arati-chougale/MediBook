Phase 4: Project Design

1. Introduction

Project design is an important phase in the development of the MediBook – Online Doctor Appointment Booking System. It describes the overall structure of the application, system architecture, database design, user interface design, and communication between different modules.

The main purpose of this phase is to convert the project requirements into a proper technical design before implementation.

2. System Architecture

MediBook follows a Client-Server Architecture using the MERN technology stack.

The system consists of three main layers:

2.1 Presentation Layer (Frontend)

- Developed using React.js and Vite.
- Provides the user interface.
- Displays doctor information and appointment details.
- Collects patient information through forms.
- Communicates with the backend using REST APIs.

2.2 Application Layer (Backend)

- Developed using Node.js and Express.js.
- Handles HTTP requests from the frontend.
- Performs input validation and business logic.
- Manages appointment booking, lookup, and cancellation.
- Communicates with MongoDB through Mongoose.

2.3 Database Layer

- Uses MongoDB as the database.
- Stores doctor information, appointments, and contact messages.
- Maintains application records.
- Supports retrieving and updating data.

System Architecture Diagram

        PATIENT / USER
               |
               v
      REACT FRONTEND (VITE)
               |
               v
        REST API REQUESTS
               |
               v
      NODE.JS + EXPRESS SERVER
               |
        -----------------
        |       |       |
        v       v       v
     Doctors Appointments Contact
        |       |       |
        -----------------
               |
               v
        MONGODB DATABASE
               |
               v
       RESPONSE TO FRONTEND
               |
               v
        DISPLAY RESULT

3. Data Flow Diagram (DFD)

A Data Flow Diagram represents how information moves between users, application processes, and the database.

3.1 Level 0 – Context Diagram

The MediBook system is represented as a single process that interacts with the patient and the database.

External Entity:

- Patient / User

Main Process:

- MediBook Online Doctor Appointment Booking System

Data Flows:

- User sends doctor search details.
- System returns doctor information.
- User submits appointment details.
- System validates and stores appointment information.
- System returns booking confirmation.
- User submits booking reference and email for appointment lookup.
- System returns appointment details.

       PATIENT / USER
              |
              | Search / Booking Details
              v
      +----------------------+
      |      MEDIBOOK        |
      |    SYSTEM            |
      +----------------------+
              |
              | Store / Retrieve Data
              v
       MONGODB DATABASE

       MEDIBOOK SYSTEM
              |
              | Results / Confirmation
              v
       PATIENT / USER

3.2 Level 1 – DFD

The main system is divided into smaller processes.

Processes:

1. Doctor Management
2. Appointment Booking
3. Appointment Management
4. Contact Management

Data Stores:

- Doctor Collection
- Appointment Collection
- ContactMessage Collection

PATIENT
   |
   v
[1. Doctor Search] <----> [Doctor Collection]
   |
   v
[2. Appointment Booking]
   |
   v
[Appointment Validation]
   |
   v
[Appointment Collection]
   |
   v
[3. Appointment Lookup / Cancellation]
   |
   v
[Appointment Collection]

PATIENT
   |
   v
[4. Contact Management]
   |
   v
[ContactMessage Collection]

4. Use Case Design

A Use Case Diagram represents the interaction between the user and the system.

Actor

Patient / User: The person who uses the MediBook application to search for doctors and manage appointments.

Main Use Cases

- View Home Page
- Browse Doctors
- Search Doctors
- Filter Doctors by Specialty
- View Doctor Details
- Book Appointment
- Receive Booking Reference
- Retrieve Appointment
- Cancel Appointment
- Submit Contact Form

Use Case Representation

          +----------------------------------+
          |             MEDIBOOK             |
          |                                  |
PATIENT --|-- View Home Page                 |
          |-- Search Doctors                 |
          |-- Filter Doctors                 |
          |-- View Doctor Details            |
          |-- Book Appointment               |
          |-- Get Booking Confirmation       |
          |-- Retrieve Appointment           |
          |-- Cancel Appointment             |
          |-- Submit Contact Form            |
          |                                  |
          +----------------------------------+

5. Database Design

MongoDB is used as the database because it stores information in flexible document-based collections.

The application contains three main collections.

5.1 Doctor Collection

The Doctor collection stores information about medical specialists.

Important fields:

Field| Description
_id| Unique doctor identifier
name| Doctor name
specialty| Medical specialization
qualifications| Educational qualifications
experience| Years of experience
hospital| Hospital affiliation
city| Doctor's city
consultationFee| Consultation charges
rating| Doctor rating
availableDays| Available days

5.2 Appointment Collection

The Appointment collection stores patient appointment information.

Important fields:

Field| Description
_id| Unique appointment identifier
patientName| Patient name
patientEmail| Patient email
patientPhone| Patient phone number
doctorId| Reference to doctor
appointmentDate| Selected appointment date
appointmentTime| Selected time slot
reason| Reason for visit
bookingReference| Unique booking reference
status| Appointment status
cancellationReason| Reason for cancellation

A booking reference is generated for each appointment to help users retrieve their booking.

5.3 ContactMessage Collection

The ContactMessage collection stores messages submitted through the contact form.

Important fields:

Field| Description
_id| Unique message identifier
name| Sender name
email| Sender email
subject| Message subject
message| Message content
createdAt| Message submission date

6. Entity Relationship Design

The Entity Relationship design describes the relationship between the main data entities.

Main Entities

1. Doctor
2. Appointment
3. ContactMessage

Relationships

- One doctor can have multiple appointments.
- Each appointment is associated with one doctor.
- A patient can book appointments without creating an account.
- Contact messages are stored independently.

ER Diagram

       +----------------------+
       |        DOCTOR        |
       +----------------------+
       | _id                  |
       | name                 |
       | specialty            |
       | qualifications       |
       | experience           |
       | consultationFee      |
       +----------------------+
                  |
                  | 1
                  |
                  | M
       +----------------------+
       |      APPOINTMENT     |
       +----------------------+
       | _id                  |
       | patientName          |
       | patientEmail         |
       | patientPhone         |
       | doctorId             |
       | appointmentDate     |
       | appointmentTime     |
       | bookingReference    |
       | status               |
       +----------------------+

       +----------------------+
       |    CONTACTMESSAGE    |
       +----------------------+
       | _id                  |
       | name                 |
       | email                |
       | subject              |
       | message              |
       | createdAt            |
       +----------------------+

The Doctor and Appointment collections are connected through the doctor identifier. ContactMessage records are independent of appointment records.

7. Frontend Design

The frontend is designed using React.js and Tailwind CSS.

The application contains the following pages:

7.1 Home Page

- Displays the MediBook introduction.
- Provides navigation to important sections.
- Highlights healthcare services and specialties.
- Provides access to doctor search and appointment booking.

7.2 Find Doctors Page

- Displays available doctor profiles.
- Provides search by doctor name, specialty, hospital, or city.
- Supports filtering by medical specialty.
- Supports sorting by rating, experience, and consultation fee.

7.3 Book Appointment Page

- Collects patient details.
- Allows selection of doctor, date, and time.
- Validates required information.
- Displays booking confirmation and unique reference.

7.4 My Appointments Page

- Allows users to retrieve appointments.
- Uses booking reference and matching email for lookup.
- Displays appointment information.
- Provides appointment cancellation functionality.

7.5 About Us Page

- Provides information about the MediBook platform.
- Explains the purpose of the application.

7.6 Contact Us Page

- Provides a contact form.
- Collects user queries and messages.
- Displays support information and FAQs.

8. Backend Design

The backend is developed using Node.js and Express.js.

The server is divided into routes, models, configuration, and data files.

Main Backend Components

Component| Purpose
server.js| Starts the Express server
config/db.js| Handles MongoDB connection
models/Doctor.js| Defines doctor data structure
models/Appointment.js| Defines appointment data structure
models/ContactMessage.js| Defines contact message structure
routes/doctors.js| Handles doctor-related APIs
routes/appointments.js| Handles appointment operations
routes/contact.js| Handles contact form requests
routes/health.js| Checks server and database status

This modular structure improves code organization and maintainability.

9. API Design

The frontend communicates with the backend through RESTful APIs.

HTTP Method| API Endpoint| Description
GET| /api/health| Checks application and database status
GET| /api/doctors| Retrieves doctor records
GET| /api/doctors/:id| Retrieves a specific doctor
POST| /api/appointments| Creates a new appointment
POST| /api/appointments/lookup| Retrieves appointment details
POST| /api/appointments/cancel| Cancels an appointment
POST| /api/contact| Submits a contact message

10. Appointment Booking Workflow Design

The appointment booking process is designed as follows:

1. Patient opens the MediBook application.
2. Patient searches for a suitable doctor.
3. Patient views doctor information.
4. Patient selects a doctor.
5. Patient enters personal and appointment details.
6. The frontend validates the entered information.
7. The backend validates the request again.
8. The system checks whether the selected time slot is available.
9. If available, the appointment is saved.
10. The system generates a unique booking reference.
11. Booking confirmation is displayed to the patient.

If the selected slot is already booked, the system returns an appropriate conflict message.

11. Appointment Lookup and Cancellation Workflow

Appointment Lookup

1. Patient opens the My Appointments page.
2. Patient enters the booking reference.
3. Patient enters the matching email address.
4. The backend verifies the supplied information.
5. The system displays the matching appointment details.

Appointment Cancellation

1. Patient retrieves the appointment.
2. Patient selects the cancellation option.
3. Patient provides a cancellation reason.
4. The backend verifies the appointment.
5. The appointment status is updated.
6. The system returns a cancellation response.

12. User Interface Design Principles

The MediBook interface follows these design principles:

- Simple and clean layout.
- White, light blue, clinical teal, and dark navy colour scheme.
- Clear navigation and readable text.
- Consistent buttons and form elements.
- Responsive page layouts.
- Appropriate loading and error messages.
- Doctor image fallback using initials or SVG when an image is unavailable.
- Easy access to important appointment features.

13. Security and Validation Design

The system includes validation and privacy-related measures.

- Required fields are checked before form submission.
- Email and phone number formats are validated.
- Past appointment dates are not accepted.
- Appointment conflicts are checked on the backend.
- Appointment lookup requires both booking reference and matching email.
- Environment variables are used for sensitive configuration.
- Database connection details are not included in public source code.
- Appropriate error responses are returned for invalid requests.

14. Database Failure and Demo Mode Design

The system is designed to handle database connection problems.

- The backend provides a health-check API.
- The frontend displays the database connection status.
- If MongoDB is unavailable, the server can continue in Demo Mode.
- Sample doctor records can be displayed through fallback data.
- Users are informed when the database is disconnected.

Database-dependent operations require a working database connection.

15. Conclusion

The project design phase defines the architecture, data flow, database structure, user interface, API communication, and major workflows of the MediBook application.

The design provides a clear structure for frontend and backend implementation. It also supports better organization, maintainability, validation, and reliable communication between different modules of the system.
