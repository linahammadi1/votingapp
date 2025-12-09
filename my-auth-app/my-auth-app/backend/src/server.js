import express from 'express';
import cors from 'cors';
import authRoutes from './routes/auth.js';
import dotenv from 'dotenv';
import pool from './db.js';

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());

app.use('/api/auth', authRoutes);

// --- ROUTES ---

// Test
app.get('/', (req, res) => {
  res.send('API Authentification est en marche 🚀');
});

// Get participants + votes
app.get('/api/participants', async (req, res) => {
  try {
    const connection = await pool.getConnection();
    const [rows] = await connection.query('SELECT * FROM participants ORDER BY id');
    connection.release();
    res.json(rows);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Vote for a participant
app.post('/api/vote', async (req, res) => {
  const { userId, participantId } = req.body;
  const connection = await pool.getConnection();

  try {
    await connection.beginTransaction();

    // Insert vote (fails if user already voted)
    await connection.query(
      'INSERT INTO votes (user_id, participant_id) VALUES (?, ?)',
      [userId, participantId]
    );

    // Update participant vote count
    await connection.query(
      'UPDATE participants SET votes_count = votes_count + 1 WHERE id = ?',
      [participantId]
    );

    await connection.commit();

    res.json({ message: 'Vote successful' });
  } catch (error) {
    await connection.rollback();
    connection.release();

    if (error.code === 'ER_DUP_ENTRY') {
      return res.status(400).json({ error: 'Vous avez déjà voté !' });
    }

    res.status(500).json({ error: error.message });
  }
});

app.listen(PORT, () => {
  console.log(`Serveur démarré sur http://localhost:${PORT}`);
});
