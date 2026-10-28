# MediBook – Online Doctor Appointment Booking System

MediBook is a modern, responsive full-stack healthcare web application built using the **MERN** stack (MongoDB, Express.js, React.js with Vite, and Node.js) styled with Tailwind CSS. It enables patients to discover certified medical specialists across diverse disciplines, check availability schedules, and book guaranteed clinical appointments with real-time slot conflict prevention.

---

## 🌟 Key Features

### 1. Modern Healthcare UI/UX
- **Visual Palette:** Clean, trustworthy medical aesthetic with crisp white, light blue, clinical teal, and dark navy accents.
- **Responsive Layout:** Optimized across desktop, tablet, and mobile devices.
- **Image Fallbacks:** Automatic initials and SVG avatars for doctor cards if network images are unavailable or blocked.
- **Interactive Specialties:** Browse and filter by popular disciplines (Cardiology, Neurology, Pediatrics, Orthopedics, Dermatology, Ophthalmology, General Medicine, Dentistry).

### 2. Specialist Doctor Directory
- Search doctors dynamically by name, specialty, hospital, or city.
- Filter doctors by medical discipline.
- Sort doctors by patient ratings, years of clinical experience, or consultation fees.
- Doctor cards detailing experience, qualifications, hospital affiliation, consultation fee, and active days.

### 3. Validated Appointment Booking
- Strict client-side and server-side validation for patient name, email, phone, selected doctor, appointment date, time slot, and reason.
- **Past-Date Prevention:** Past calendar dates are disabled both in the UI and rejected on the backend.
- **Conflict Prevention:** Prevents duplicate bookings for the same doctor at the same date and time slot.
- **Booking Reference Generation:** Automatically assigns unique reference codes (e.g., `MB-892415`).
- Success confirmation screen displaying the reference code with quick one-click copy.

### 4. Patient Privacy & Appointment Management
- **Two-Factor Record Verification:** To protect patient confidentiality, records cannot be browsed publicly. Looking up an appointment requires **both** the Booking Reference and the matching patient Email address.
- Detailed view of doctor, schedule, consultation fee, and visit reason.
- Secure appointment cancellation with reason recording and immediate status update.

### 5. Inquiries & Contact Support
- Contact form validated and persisted to MongoDB (`ContactMessage` collection).
- Common questions accordion and emergency medical helpdesk hotline details.

### 6. Resilient Database Connectivity & Graceful Fallback
- Dynamic health check endpoint (`/api/health`) reporting live MongoDB connection state.
- Interactive Database Status badge in the navigation bar.
- If MongoDB credentials are not yet configured or the database service is offline, the server continues running in **Demo Mode**, serving sample doctor records for UI evaluation while transparently informing the user that MongoDB is disconnected.

---

## 🛠️ Technology Stack

| Layer | Technologies |
|---|---|
| **Frontend** | React 18, Vite 5, React Router v6, Tailwind CSS, Lucide React Icons |
| **Backend** | Node.js, Express.js, CORS, Dotenv |
| **Database** | MongoDB with Mongoose ODM |
| **Architecture** | RESTful API Client-Server Architecture |

---

## 📁 Project Directory Structure

```text
MediBook/
├── client/                      # React Frontend (Vite)
│   ├── public/
│   │   └── favicon.svg          # Medical cross brand favicon
│   ├── src/
│   │   ├── components/
│   │   │   ├── Navbar.jsx               # Header, navigation, and DB status badge
│   │   │   ├── Footer.jsx               # Brand links, specialties, and disclaimer
│   │   │   ├── DoctorCard.jsx           # Specialist card with image fallback
│   │   │   ├── SpecialtyCard.jsx        # Discipline card with Lucide icons
│   │   │   ├── DatabaseStatusBadge.jsx  # Live MongoDB status pill & modal
│   │   │   └── LoadingSpinner.jsx       # Medical pulse loader
│   │   ├── pages/
│   │   │   ├── Home.jsx                 # Hero, specialties, featured doctors, benefits
│   │   │   ├── FindDoctors.jsx          # Doctor search & filters
│   │   │   ├── BookAppointment.jsx      # Validated booking form & confirmation
│   │   │   ├── MyAppointments.jsx       # Reference & email lookup and cancellation
│   │   │   ├── AboutUs.jsx              # Mission, vision, clinical advisory board
│   │   │   └── ContactUs.jsx            # Validated message form & FAQs
│   │   ├── services/
│   │   │   └── api.js                   # Universal API fetch client
│   │   ├── data/
│   │   │   └── fallbackData.js          # Default specialties and sample doctors
│   │   ├── App.jsx                      # Routing and layout shell
│   │   ├── main.jsx                     # Vite React entry point
│   │   └── index.css                    # Tailwind CSS directives
│   ├── index.html                       # HTML template with Inter font
│   ├── vite.config.js                   # Vite configuration with /api proxy
│   ├── tailwind.config.js               # Healthcare color scheme & typography
│   ├── postcss.config.js
│   ├── package.json
│   ├── .env.example
│   └── .env
│
├── server/                      # Node.js Express Backend
│   ├── config/
│   │   └── db.js                        # Mongoose connection with fallback handling
│   ├── models/
│   │   ├── Doctor.js                    # Doctor schema & indexes
│   │   ├── Appointment.js               # Appointment schema & conflict index
│   │   └── ContactMessage.js            # Contact form schema
│   ├── routes/
│   │   ├── health.js                    # GET /api/health
│   │   ├── doctors.js                   # GET /api/doctors, GET /api/doctors/:id
│   │   ├── appointments.js              # POST /api/appointments, /lookup, /cancel
│   │   └── contact.js                   # POST /api/contact
│   ├── data/
│   │   └── sampleDoctors.js             # 10 sample medical specialist records
│   ├── seed.js                          # Database seeding utility
│   ├── server.js                        # Express server entry point
│   ├── package.json
│   ├── .env.example
│   └── .env
│
├── package.json                 # Root script runner (concurrently)
└── README.md                    # Project documentation
```

---

## 📋 Prerequisites

Before running the application, make sure you have the following installed on your system:
- **Node.js** (v18.0.0 or higher recommended, e.g. Node v20 LTS)
- **npm** (v9.0.0 or higher)
- **MongoDB** (either a free [MongoDB Atlas](https://www.mongodb.com/cloud/atlas) cloud cluster or a local MongoDB community service)

---

## ⚙️ Installation & Setup

### 1. Clone or Open the Project
Navigate to the root directory:
```bash
cd c:\Users\arati\MediBook
```

### 2. Install Dependencies
Install dependencies for both backend and frontend:
```bash
# Install backend dependencies
cd server
npm install

# Install frontend dependencies
cd ../client
npm install

# (Optional) Install root helper dependencies
cd ..
npm install
```

---

## 🗄️ MongoDB Database Setup

You can connect MediBook to either a free **MongoDB Atlas cloud cluster** or a **local MongoDB service**.

### Option A: MongoDB Atlas (Recommended Free Cloud Database)

1. Go to [MongoDB Atlas](https://www.mongodb.com/cloud/atlas) and create a free account.
2. Create a free **M0 Sandbox** cluster.
3. Under **Security → Database Access**:
   - Add a new database user (e.g. username `medibook_admin` and a strong password).
4. Under **Security → Network Access**:
   - Click **Add IP Address** and choose **Allow Access From Anywhere** (`0.0.0.0/0`) for development.
5. In your cluster dashboard, click **Connect → Drivers (Node.js)**.
6. Copy the connection string. It will look like:
   ```text
   mongodb+srv://<username>:<password>@cluster0.abcde.mongodb.net/medibook?retryWrites=true&w=majority
   ```
7. Replace `<username>` and `<password>` with your database user credentials.
8. Paste this connection string into `server/.env`:
   ```env
   MONGODB_URI=mongodb+srv://medibook_admin:YourStrongPassword123@cluster0.abcde.mongodb.net/medibook?retryWrites=true&w=majority
   ```

### Option B: Local MongoDB Service

If you have MongoDB Community Server installed locally on port 27017:
```env
MONGODB_URI=mongodb://127.0.0.1:27017/medibook
```

---

## 🌱 Seeding Sample Doctors into MongoDB

Once your `MONGODB_URI` is set in `server/.env`, populate the database with the sample medical specialist profiles:

```bash
cd server
npm run seed
```

**Expected Seed Output:**
```text
⏳ Connecting to MongoDB for seeding...
✅ Connected to MongoDB.
ℹ️ Current doctors in database: 0
🗑️ Removed 0 existing sample doctors.
🎉 Successfully seeded 10 sample doctors into MongoDB!

Seeded Doctors Summary:
  1. Dr. Sarah Jenkins — Cardiology ($120)
  2. Dr. Marcus Vance — Neurology ($150)
  3. Dr. Elena Rostova — Pediatrics ($95)
  4. Dr. David Chen — Orthopedics ($130)
  5. Dr. Priya Patel — Dermatology ($110)
  6. Dr. Robert Martinez — General Medicine ($85)
  7. Dr. Aaliyah Reynolds — Ophthalmology ($115)
  8. Dr. James Wilson — Dentistry ($90)
  9. Dr. Leila Hosseini — Cardiology ($125)
  10. Dr. Anthony Ross — Neurology ($140)

✅ Seeding complete. Closing connection.
```

---

## 🚀 Running the Application

### Option A: Run Both Concurrently (From Root)
```bash
npm run dev
```

### Option B: Run in Separate Terminals

**Terminal 1 — Express Backend:**
```bash
cd server
npm start
# Server starts on http://localhost:5000
```

**Terminal 2 — React Client (Vite):**
```bash
cd client
npm run dev
# Frontend starts on http://localhost:5173
```

Open your web browser and navigate to:
```text
http://localhost:5173
```

---

## 🧪 Testing the REST APIs

You can test the backend endpoints directly using curl, Postman, or PowerShell:

### 1. Health & Database Check
```bash
curl http://localhost:5000/api/health
```
**Response:**
```json
{
  "status": "ok",
  "service": "MediBook API Server",
  "database": {
    "connected": true,
    "state": "connected",
    "message": "MongoDB is connected and operational."
  }
}
```

### 2. Get All Doctors
```bash
curl http://localhost:5000/api/doctors
```

### 3. Filter Doctors by Specialty
```bash
curl "http://localhost:5000/api/doctors?specialty=Cardiology"
```

### 4. Book an Appointment
```bash
curl -X POST http://localhost:5000/api/appointments \
  -H "Content-Type: application/json" \
  -d '{
    "patientName": "Jane Doe",
    "patientEmail": "jane.doe@example.com",
    "patientPhone": "+1 (555) 234-5678",
    "doctorId": "665000000000000000000001",
    "appointmentDate": "2026-11-15",
    "appointmentTime": "10:30 AM",
    "reason": "Routine cardiovascular consultation and blood pressure evaluation."
  }'
```

### 5. Look Up Appointment by Reference & Email
```bash
curl -X POST http://localhost:5000/api/appointments/lookup \
  -H "Content-Type: application/json" \
  -d '{
    "bookingReference": "MB-892415",
    "patientEmail": "jane.doe@example.com"
  }'
```

### 6. Cancel an Appointment
```bash
curl -X POST http://localhost:5000/api/appointments/cancel \
  -H "Content-Type: application/json" \
  -d '{
    "bookingReference": "MB-892415",
    "patientEmail": "jane.doe@example.com",
    "cancellationReason": "Schedule conflict"
  }'
```

### 7. Send Contact Us Message
```bash
curl -X POST http://localhost:5000/api/contact \
  -H "Content-Type: application/json" \
  -d '{
    "name": "Alex Morgan",
    "email": "alex@example.com",
    "subject": "Insurance Coverage Inquiry",
    "message": "Hello, I would like to confirm whether MediBook specialist visits accept blue cross insurance."
  }'
```

---

## 🛠️ Troubleshooting Common Errors

### 1. `MongooseServerSelectionError: connect ECONNREFUSED 127.0.0.1:27017`
- **Cause:** Local MongoDB service is not running on your computer.
- **Solution:** 
  1. Either start your local MongoDB service (`net start MongoDB` or via Windows Services), or
  2. Switch to a free cloud MongoDB Atlas cluster and set the `MONGODB_URI` string in `server/.env`.
  3. Note: The server handles this error gracefully and will continue running in offline demonstration mode.

### 2. `MongooseServerSelectionError: querySrv ENOTFOUND` or Atlas Connection Timeout
- **Cause:** Network firewall, incorrect Atlas connection string, or IP address not whitelisted in Atlas.
- **Solution:** In MongoDB Atlas dashboard under **Network Access**, ensure `0.0.0.0/0` (Allow access from anywhere) is added to your IP Access List.

### 3. Port 5000 or Port 5173 Already in Use
- **Solution:** 
  - Change the port in `server/.env` (e.g. `PORT=5001`) and update the proxy in `client/vite.config.js`.
  - Or terminate the lingering process on Windows using:
    ```powershell
    Get-Process -Id (Get-NetTCPConnection -LocalPort 5000).OwningProcess | Stop-Process -Force
    ```

### 4. Appointment Booking Conflict (HTTP 409)
- **Cause:** Another appointment is already booked for that specialist at that specific date and time slot.
- **Solution:** Choose a different time slot or another appointment date.

---

## 🔒 Security & Privacy Practices
- **No Hardcoded Secrets:** Credentials, ports, and MongoDB URIs are managed through `.env` files.
- **Data Sanitization & Validation:** All incoming inputs are trimmed, type-checked, format-verified, and validated against past dates and duplicate times.
- **No Public Patient Enumeration:** Patient appointments cannot be listed in bulk. Retrieval strictly requires both the unique booking reference and the matching email.
- **Demonstration Notice:** MediBook clearly displays notices indicating that sample records are for demonstration purposes and no real payment processing or medical advice is performed.

---

## 📄 License
This project is open-source and available under the [ISC License](LICENSE).

