const db = require('../config/db');

class BackupModel {
  static async create(userId, title, payload) {
    const [result] = await db.execute(
      'INSERT INTO backups (user_id, backup_title, data_payload) VALUES (?, ?, ?)',
      [userId, title, payload]
    );
    return { id: result.insertId, user_id: userId, backup_title: title };
  }

  static async getAllByUser(userId) {
    const [rows] = await db.execute(
      'SELECT id, backup_title, data_payload, created_at FROM backups WHERE user_id = ? ORDER BY created_at DESC',
      [userId]
    );
    return rows;
  }
}

module.exports = BackupModel;
