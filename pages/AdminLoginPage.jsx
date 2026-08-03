import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { loginAdmin } from '@/lib/pocketbase'

export default function AdminLoginPage() {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [show, setShow] = useState(false)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const navigate = useNavigate()

  async function handleSubmit(e) {
    e.preventDefault()
    setLoading(true); setError('')
    const res = await loginAdmin(email, password)
    setLoading(false)
    if (res.success) navigate('/admin/dashboard')
    else setError(res.error)
  }

  return (
    <div style={{ minHeight: '100vh', background: '#0f1117', display: 'flex', position: 'relative', overflow: 'hidden' }}>

      {/* Fond décoratif gauche */}
      <div style={{ display: 'none', width: '55%', background: 'linear-gradient(135deg, #1a2e1a 0%, #0f1f0f 50%, #1a1a0f 100%)', position: 'relative', overflow: 'hidden' }} className="login-left">
        <div style={{ position: 'absolute', inset: 0, backgroundImage: 'radial-gradient(circle at 30% 40%, rgba(212,160,23,0.08) 0%, transparent 50%), radial-gradient(circle at 70% 70%, rgba(26,107,60,0.08) 0%, transparent 50%)' }} />
        <div style={{ position: 'absolute', bottom: '10%', left: '10%', right: '10%' }}>
          <div style={{ width: '48px', height: '48px', background: 'rgba(212,160,23,0.15)', borderRadius: '12px', display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: '1.5rem' }}>
            <img src="/images/logo/pegasen-logo.png" alt="" style={{ width: '32px', height: '32px', objectFit: 'contain' }} />
          </div>
          <h1 style={{ fontFamily: '"Playfair Display", serif', fontSize: '2.8rem', color: 'white', lineHeight: 1.15, marginBottom: '1rem' }}>
            Tableau de bord<br /><span style={{ color: '#D4A017' }}>PEGASEN221</span>
          </h1>
          <p style={{ color: 'rgba(255,255,255,0.45)', fontSize: '1rem', lineHeight: 1.7, maxWidth: '360px' }}>
            Gérez vos demandes, analysez vos données touristiques et suivez vos réservations en temps réel.
          </p>
          <div style={{ display: 'flex', gap: '2rem', marginTop: '3rem' }}>
            {[['📊','Analytics'], ['📬','Demandes'], ['🌍','Voyageurs']].map(([ic,l]) => (
              <div key={l} style={{ textAlign: 'center' }}>
                <div style={{ fontSize: '1.5rem', marginBottom: '4px' }}>{ic}</div>
                <span style={{ color: 'rgba(255,255,255,0.4)', fontSize: '0.78rem' }}>{l}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Formulaire */}
      <div style={{ flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '2rem' }}>
        <div style={{ width: '100%', maxWidth: '400px' }}>
          {/* Logo */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '3rem' }}>
            <div style={{ width: '44px', height: '44px', background: 'rgba(212,160,23,0.12)', borderRadius: '12px', display: 'flex', alignItems: 'center', justifyContent: 'center', border: '1px solid rgba(212,160,23,0.2)' }}>
              <img src="/images/logo/pegasen-logo.png" alt="" style={{ width: '28px', height: '28px', objectFit: 'contain' }} />
            </div>
            <div>
              <p style={{ fontFamily: '"Playfair Display", serif', color: 'white', fontSize: '1.1rem', fontWeight: 700, margin: 0 }}>PEGASEN221</p>
              <p style={{ color: 'rgba(255,255,255,0.35)', fontSize: '0.72rem', margin: 0, letterSpacing: '0.1em', textTransform: 'uppercase' }}>Administration</p>
            </div>
          </div>

          <h2 style={{ fontFamily: '"Playfair Display", serif', fontSize: '1.8rem', color: 'white', margin: '0 0 0.4rem' }}>Connexion</h2>
          <p style={{ color: 'rgba(255,255,255,0.4)', fontSize: '0.88rem', margin: '0 0 2.5rem' }}>Accès réservé au propriétaire</p>

          <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
            <div>
              <label style={{ display: 'block', color: 'rgba(255,255,255,0.6)', fontSize: '0.78rem', fontWeight: 600, marginBottom: '8px', textTransform: 'uppercase', letterSpacing: '0.07em' }}>Email</label>
              <input type="email" value={email} onChange={e => setEmail(e.target.value)} required placeholder="admin@pegasen221.com"
                style={{ width: '100%', padding: '12px 16px', background: 'rgba(255,255,255,0.06)', border: '1px solid rgba(255,255,255,0.1)', borderRadius: '10px', color: 'white', fontSize: '0.9rem', outline: 'none', boxSizing: 'border-box', transition: 'all 0.2s' }}
                onFocus={e => { e.target.style.borderColor = '#D4A017'; e.target.style.background = 'rgba(255,255,255,0.08)' }}
                onBlur={e => { e.target.style.borderColor = 'rgba(255,255,255,0.1)'; e.target.style.background = 'rgba(255,255,255,0.06)' }} />
            </div>
            <div>
              <label style={{ display: 'block', color: 'rgba(255,255,255,0.6)', fontSize: '0.78rem', fontWeight: 600, marginBottom: '8px', textTransform: 'uppercase', letterSpacing: '0.07em' }}>Mot de passe</label>
              <div style={{ position: 'relative' }}>
                <input type={show ? 'text' : 'password'} value={password} onChange={e => setPassword(e.target.value)} required placeholder="••••••••••"
                  style={{ width: '100%', padding: '12px 44px 12px 16px', background: 'rgba(255,255,255,0.06)', border: '1px solid rgba(255,255,255,0.1)', borderRadius: '10px', color: 'white', fontSize: '0.9rem', outline: 'none', boxSizing: 'border-box', transition: 'all 0.2s' }}
                  onFocus={e => { e.target.style.borderColor = '#D4A017'; e.target.style.background = 'rgba(255,255,255,0.08)' }}
                  onBlur={e => { e.target.style.borderColor = 'rgba(255,255,255,0.1)'; e.target.style.background = 'rgba(255,255,255,0.06)' }} />
                <button type="button" onClick={() => setShow(!show)}
                  style={{ position: 'absolute', right: '14px', top: '50%', transform: 'translateY(-50%)', background: 'none', border: 'none', color: 'rgba(255,255,255,0.35)', cursor: 'pointer', fontSize: '1rem' }}>
                  {show ? '🙈' : '👁️'}
                </button>
              </div>
            </div>

            {error && (
              <div style={{ background: 'rgba(239,68,68,0.1)', border: '1px solid rgba(239,68,68,0.3)', borderRadius: '8px', padding: '10px 14px', color: '#fca5a5', fontSize: '0.85rem' }}>
                ⚠️ {error}
              </div>
            )}

            <button type="submit" disabled={loading}
              style={{ width: '100%', padding: '13px', background: loading ? 'rgba(212,160,23,0.3)' : 'linear-gradient(135deg, #D4A017, #F0C040)', color: '#1C1208', fontWeight: 700, fontSize: '0.95rem', border: 'none', borderRadius: '10px', cursor: loading ? 'not-allowed' : 'pointer', transition: 'all 0.3s', marginTop: '0.5rem', boxShadow: loading ? 'none' : '0 4px 20px rgba(212,160,23,0.35)' }}>
              {loading ? '⏳ Connexion...' : 'Se connecter →'}
            </button>
          </form>

          <p style={{ textAlign: 'center', color: 'rgba(255,255,255,0.2)', fontSize: '0.75rem', marginTop: '2rem' }}>
            PEGASEN221 Excursions · Sénégal
          </p>
        </div>
      </div>

      <style>{`
        @media (min-width: 900px) { .login-left { display: flex !important; flex-direction: column; justify-content: flex-end; } }
      `}</style>
    </div>
  )
}