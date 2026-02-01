const router = require('express').Router();
const bcrypt = require('bcrypt');
const db = require('../config/mysql');

// REGISTER
router.post('/register', async (req, res) => {
  const { username, password } = req.body;
  const hash = await bcrypt.hash(password, 10);

  db.query(
    'INSERT INTO users (username, password) VALUES (?,?)',
    [username, hash],
    () => res.json({ message: 'User registered' })
  );
});

// LOGIN
router.post('/login', (req, res) => {
  const { username, password } = req.body;

  db.query(
    'SELECT * FROM users WHERE username = ?',
    [username],
    async (err, result) => {
      if (!result.length)
        return res.status(401).json({ message: 'User not found' });

      const match = await bcrypt.compare(password, result[0].password);
      if (!match)
        return res.status(401).json({ message: 'Wrong password' });

      res.json({ message: 'Login success', userId: result[0].id });
    }
  );
});

module.exports = router;
