const express = require('express');
const dotenv = require('dotenv');
const cors = require('cors');
const authRoutes = require('./routes/authRoutes');
const backupRoutes = require('./routes/backupRoutes');
dotenv.config();
const app = express();
app.use(cors());
app.use(express.json());

app.use('/api/auth', authRoutes);
app.use('/api/backups', backupRoutes);

app.use((err, req, res, next) => {
  console.error(err.message);
  res.status(500).json({ success: false, message: 'Internal Server Error', error: err.message });
});
const PORT = process.env.PORT || 5001;
app.listen(PORT, () => console.log(`FocusFlow backend server running on port ${PORT}`));
