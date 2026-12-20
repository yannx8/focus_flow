const express = require('express');
const router = express.Router();
const verifyToken = require('../middleware/authMiddleware');
const BackupModel = require('../models/backupModel');

// Every backup route requires a valid cloud account token.
router.use(verifyToken);

// UPLOAD A BACKUP
router.post('/', async (req, res, next) => {
  try {
    const { backup_title, data_payload } = req.body;
    if (!backup_title || !data_payload) {
      return res.status(400).json({ success: false, message: 'Please provide backup_title and data_payload.' });
    }
    // data_payload is stored as TEXT: accept a string or any JSON value.
    const payload = typeof data_payload === 'string' ? data_payload : JSON.stringify(data_payload);
    const backup = await BackupModel.create(req.user.id, backup_title, payload);
    res.status(201).json({ success: true, message: 'Backup saved successfully', data: backup });
  } catch (error) {
    next(error);
  }
});

// LIST THE AUTHENTICATED USER'S BACKUPS
router.get('/', async (req, res, next) => {
  try {
    const backups = await BackupModel.getAllByUser(req.user.id);
    res.status(200).json({ success: true, data: backups });
  } catch (error) {
    next(error);
  }
});

module.exports = router;
