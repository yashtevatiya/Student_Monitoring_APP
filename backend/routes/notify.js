module.exports = (app, io) => {
  app.post('/api/notify/bus-arrival', (req, res) => {
    const { studentId, message } = req.body;
    io.emit('notification', { studentId, message });
    res.status(200).json({ success: true });
  });

  app.post('/api/notify/sos', (req, res) => {
    const { studentId, message } = req.body;
    io.emit('notification', { studentId, message });
    res.status(200).json({ success: true });
  });
};
