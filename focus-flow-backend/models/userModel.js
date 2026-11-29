const db = require('../config/db');
class UserModel {
  static async getByEmail(email) {
    const [rows] = await db.execute('SELECT * FROM cloud_users WHERE email = ?', [email]);

    return rows[0];
  }
  static async create(email, hashedPassword) {
    const [result] = await db.execute(
      'INSERT INTO cloud_users (email, password) VALUES (?, ?)',
      [email, hashedPassword]
    );
    return { id: result.insertId, email };
  }
}
module.exports = UserModel;
