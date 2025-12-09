import express from 'express'
import bcrypt from 'bcryptjs'
import pool from '../db.js'

const router = express.Router()

// REGISTER
router.post('/register', async (req, res) => {
  try {
    const { name, email, password } = req.body

    if (!name || !email || !password) {
      return res.status(400).json({ message: 'Tous les champs sont requis' })
    }

    const connection = await pool.getConnection()

    // Vérifier si l'email existe déjà
    const [existingUser] = await connection.query('SELECT * FROM users WHERE email = ?', [email])
    if (existingUser.length > 0) {
      connection.release()
      return res.status(400).json({ message: 'Cet email est déjà utilisé' })
    }

    // Hasher le mot de passe
    const salt = await bcrypt.genSalt(10)
    const hashedPassword = await bcrypt.hash(password, salt)

    // Créer l'utilisateur
    const [result] = await connection.query(
      'INSERT INTO users (name, email, password) VALUES (?, ?, ?)',
      [name, email, hashedPassword]
    )

    connection.release()

    res.status(201).json({
      message: 'Inscription réussie',
      user: { id: result.insertId, name, email }
    })
  } catch (err) {
    console.error(err)
    res.status(500).json({ message: 'Erreur serveur' })
  }
})

// LOGIN
router.post('/login', async (req, res) => {
  try {
    const { email, password } = req.body

    const connection = await pool.getConnection()
    const [rows] = await connection.query('SELECT * FROM users WHERE email = ?', [email])
    const user = rows[0]

    if (!user) {
      connection.release()
      return res.status(400).json({ message: 'Email ou mot de passe incorrect' })
    }

    const isMatch = await bcrypt.compare(password, user.password)
    if (!isMatch) {
      connection.release()
      return res.status(400).json({ message: 'Email ou mot de passe incorrect' })
    }

    connection.release()

    // Tu pourras ajouter un JWT ici plus tard
    res.json({
      message: 'Connexion réussie',
      user: { id: user.id, name: user.name, email: user.email }
    })
  } catch (err) {
    console.error(err)
    res.status(500).json({ message: 'Erreur serveur' })
  }
})

export default router