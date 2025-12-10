
import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import './LoginRegister.css'

export default function LoginRegister() {
  const [isLogin, setIsLogin] = useState(true)
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)

  const navigate = useNavigate()

  const handleSubmit = async (e) => {
    e.preventDefault()
    setError('')
    setLoading(true)

    const endpoint = isLogin ? '/login' : '/register'
    const body = isLogin
      ? { email, password }
      : { name, email, password }

    try {
      const response = await fetch(`http://localhost:5000/api/auth${endpoint}`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(body),
      })

      const data = await response.json()

      if (!response.ok) {
        setError(data.message || 'Une erreur est survenue')
        setLoading(false)
        return
      }

      // Succès → on sauvegarde l'utilisateur et on redirige
      localStorage.setItem('currentUser', JSON.stringify(data.user))
      navigate('/welcome')

    } catch (err) {
      setError('Impossible de contacter le serveur. Vérifie que le backend est lancé.')
      console.error(err)
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="login-register-bg">
      <div className="login-register-container">
        <h2 className="login-register-title">
          {isLogin ? 'Connexion' : 'Inscription'}
        </h2>

        <form onSubmit={handleSubmit} className="login-register-form">
          {!isLogin && (
            <input
              type="text"
              placeholder="Nom complet"
              value={name}
              onChange={(e) => setName(e.target.value)}
              required={!isLogin}
              disabled={loading}
            />
          )}

          <input
            type="email"
            placeholder="Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
            disabled={loading}
          />

          <input
            type="password"
            placeholder="Mot de passe"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
            disabled={loading}
          />

          {error && (
            <div className="login-register-error">
              {error}
            </div>
          )}

          <button
            type="submit"
            disabled={loading}
          >
            {loading ? 'Chargement...' : (isLogin ? 'Se connecter' : "S'inscrire")}
          </button>
        </form>

        <div className="login-register-switch">
          {isLogin ? "Pas de compte ?" : "Déjà un compte ?"}
          <button
            type="button"
            onClick={() => {
              setIsLogin(!isLogin)
              setError('')
              setName('')
              setEmail('')
              setPassword('')
            }}
            disabled={loading}
          >
            {isLogin ? "S'inscrire" : 'Se connecter'}
          </button>
        </div>
      </div>
    </div>
  )
}
