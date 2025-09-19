# Student Monitoring App Integration Test Plan

## 1. ESP32 → Backend
- [ ] Power on ESP32 with latest firmware
- [ ] Scan RFID tag
- [ ] Check backend logs for received `/api/rfid/event` POST
- [ ] Confirm event is stored in `rfid_events` table in PostgreSQL
- [ ] Trigger GPS location and barcode scan, confirm backend receives and stores data

## 2. Backend → Database
- [ ] Use Postman/curl to POST to `/api/rfid/event`, `/api/bus/location`, `/api/attendance/record`, `/api/library/scan`
- [ ] Query PostgreSQL tables to confirm data is stored correctly
- [ ] Check for errors in backend logs

## 3. Backend → Frontend
- [ ] Serve frontend (`frontend/index.html`)
- [ ] Confirm dashboard displays live bus location, attendance, library, and analytics
- [ ] Scan barcode in frontend, confirm book info is fetched from backend

## 4. Backend → Notifications
- [ ] Trigger bus entry/exit or SOS event
- [ ] Confirm SMS/push notification is sent (check SIM800 or API logs)
- [ ] Confirm notification is stored in `notifications` table

## 5. End-to-End
- [ ] Scan RFID on ESP32, confirm event appears in frontend dashboard
- [ ] Scan barcode on ESP32, confirm book info updates in frontend
- [ ] Trigger SOS, confirm notification is sent and displayed

## 6. Error Handling
- [ ] Disconnect ESP32 from network, confirm retry logic
- [ ] Send invalid data to backend, confirm error response
- [ ] Check frontend for user-friendly error messages

## 7. Security
- [ ] Attempt unauthorized API access, confirm rejection
- [ ] Test JWT authentication (if enabled)

---
Run through each checklist item and confirm all modules are connected and working as expected. Log any issues for debugging.
