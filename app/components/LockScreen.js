'use client'
import { useState, useEffect } from 'react'

export default function LockScreen({ endsAt, onUnlock }) {
  const [timeLeft, setTimeLeft] = useState(0)

  useEffect(() => {
    if (!endsAt) return
    const update = () => {
      const remaining = Math.max(0, Math.floor((new Date(endsAt) - new Date()) / 1000))
      setTimeLeft(remaining)
      if (remaining === 0) onUnlock()
    }
    update()
    const interval = setInterval(update, 1000)
    return () => clearInterval(interval)
  }, [endsAt])

  const formatTime = (secs) => {
    const h = Math.floor(secs / 3600)
    const m = Math.floor((secs % 3600) / 60)
    const s = secs % 60
    if (h > 0) return `${h}h ${String(m).padStart(2, '0')}m`
    return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`
  }

  return (
    <div className="lock-overlay" style={{ textAlign: 'center' }}>

      <div style={{ fontSize: 56, marginBottom: 24 }}>🔒</div>

      <div className="mono" style={{ fontSize: 32, fontWeight: 700, marginBottom: 8, color: 'var(--red)' }}>
        You're Lockt.
      </div>

      <div style={{ fontSize: 15, color: 'var(--muted)', marginBottom: 48, lineHeight: 1.6, maxWidth: 300 }}>
        Tu as raté ton contrat. L'accès est bloqué.
      </div>

      <div style={{
        background: 'var(--red-bg)',
        border: '1px solid var(--red-dark)',
        borderRadius: 'var(--radius-lg)',
        padding: '32px 48px',
        marginBottom: 48,
      }}>
        <div style={{ fontSize: 11, color: 'var(--muted)', textTransform: 'uppercase', letterSpacing: '0.1em', marginBottom: 12 }}>
          Temps restant
        </div>
        <div className="mono" style={{ fontSize: 52, fontWeight: 700, color: 'var(--red)', letterSpacing: '-1px' }}>
          {formatTime(timeLeft)}
        </div>
      </div>

      <div style={{ fontSize: 13, color: 'var(--muted)', lineHeight: 1.7, maxWidth: 280, marginBottom: 32 }}>
        C'est le contrat que tu as signé.<br />
        Pas de raccourci. Pas d'exception.<br />
        Utilise ce temps pour travailler.
      </div>

      {/* Small print - can't actually block other apps in PWA */}
      <div style={{ fontSize: 11, color: 'var(--muted2)', maxWidth: 280, lineHeight: 1.5 }}>
        En version app native, toutes tes apps seront réellement bloquées.
      </div>
    </div>
  )
}
