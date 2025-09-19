# Student Monitoring App Backend

This backend powers the RRK School Moradabad Student Monitoring App.

## Features
- RFID event handling (bus/class entry/exit)
- Bus live tracking (GPS/GPRS)
- Parent notifications (WebSocket, SMS/push/email integration ready)
- Library management (barcode scan, book CRUD)
- Attendance and analytics dashboard

## Tech Stack
- Node.js + Express
- MongoDB (Mongoose)
- Socket.io (real-time updates)
- JWT (authentication, ready for extension)

## How to Run
1. Install dependencies:
   ```bash
   cd backend
   npm install
   ```
2. Start MongoDB locally (default: mongodb://localhost:27017/student_monitoring)
3. Start the server:
   ```bash
   npm start
   ```

## API Endpoints
- `/api/rfid/event` — Log RFID events (bus/class entry/exit)
- `/api/bus/location` — Post bus GPS location
- `/api/bus/live` — Get latest bus location
- `/api/attendance/record` — Record attendance
- `/api/attendance/student/:id` — Get student attendance
- `/api/library/scan` — Scan book barcode
- `/api/library/books` — List all books
- `/api/notify/bus-arrival` — Notify parent on bus arrival
- `/api/notify/sos` — SOS notification
- `/api/dashboard/metrics` — Get dashboard analytics

## Models
- User
- RFIDEvent
- BusLocation
- Attendance
- Book
- LibraryTransaction

---
Extend with authentication, SMS/email integration, and hardware communication as needed.
