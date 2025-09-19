
const express = require('express');
const cors = require('cors');
const http = require('http');
const socketIo = require('socket.io');
require('dotenv').config();

const app = express();
const server = http.createServer(app);
const io = socketIo(server, { cors: { origin: '*' } });

app.use(cors());
app.use(express.json());

// Import PostgreSQL routes
app.use(require('./routes/rfid_pg'));
app.use(require('./routes/bus_pg'));
app.use(require('./routes/attendance_pg'));
app.use(require('./routes/library_pg'));
app.use(require('./routes/notify_pg'));
app.use(require('./routes/dashboard_pg'));

const PORT = process.env.PORT || 5000;
server.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
