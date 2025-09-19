# PostgreSQL Database for Student Monitoring App

## How to Use
1. Ensure PostgreSQL is installed and running.
2. Create a new database (e.g. `student_monitoring`).
3. Run `schema.sql` to create all tables:
   ```bash
   psql -U <username> -d student_monitoring -f schema.sql
   ```
4. Update backend code to use PostgreSQL (e.g. with `pg` or `sequelize`).

## Tables
- users
- rfid_events
- bus_locations
- attendance
- books
- library_transactions
- notifications

---
You can extend the schema for more features as needed.
