'use client'
import { getCoachMessage } from '../lib/coach'

export default function ResultScreen({ data, user, onDone }) {
  const success = data?.success
  const session = data?.session
  const penalty = data?.penalty

  const durationLabel = session?.duration >= 60
    ? `${Math.floor(session.duration / 60)}h${session.duration % 60 > 0 ? session.duration % 60 + 'min' : ''}`
    : `${session?.duration}min`

  return (
    <div style={{ flex: 1, display: 'flex', flexDirection: 'column', padding: '32px 20px', alignItems: 'center' }}>

      {/* Icon */}
      <div style={{ fontSize: 56, marginBottom: 20, marginTop: 20 }}>
        {success ? '✓' : '✗'}
      </div>

      {/* Title */}
      <div style={{
        fontSize: 28,
        fontWeight: 700,
        marginBottom: 8,
        color: success ? 'var(--green)' : 'var(--red)',
        textAlign: 'center',
        fontFamily: 'var(--font-mono)',
      }}>
        {success ? 'Contrat honoré.' : "You're Lockt."}
      </div>

      {/* Subtitle */}
      <div style={{ fontSize: 14, color: 'var(--muted)', marginBottom: 32, textAlign: 'center', lineHeight: 1.5 }}>
        {success
          ? getCoachMessage('success')
          : getCoachMessage('failure')}
      </div>

      {/* Session summary */}
      <div className={`card ${success ? 'card-green' : 'card-red'}`} style={{ width: '100%', marginBottom: 20 }}>
        <div style={{ fontSize: 11, color: 'var(--muted)', textTransform: 'uppercase', letterSpacing: '0.07em', marginBottom: 10 }}>Session</div>
        <div style={{ fontSize: 14, fontWeight: 500, marginBottom: 8, lineHeight: 1.4 }}>"{session?.task}"</div>
        <div style={{ fontSize: 13, color: 'var(--muted)' }}>{durationLabel} déclarées</div>
      </div>

      {/* Penalty applied */}
      {!success && penalty && (
        <div className="card card-red" style={{ width: '100%', marginBottom: 20 }}>
          <div style={{ fontSize: 11, color: 'var(--red)', textTransform: 'uppercase', letterSpacing: '0.07em', marginBottom: 8, fontWeight: 600 }}>Pénalité appliquée</div>
          <div style={{ fontSize: 14, color: 'var(--text)' }}>
            {penalty === 1 && '🔒 Blocage apps — 2 heures'}
            {penalty === 2 && '💪 Tâche pénible — à compléter maintenant'}
            {penalty === 3 && '💸 Mise financière — Stripe (bientôt)'}
            {penalty === 4 && '💀 Blocage apps — 12 heures'}
            {penalty === 5 && '☠️ Reset complet — niveau réduit, streak perdu'}
          </div>
        </div>
      )}

      {/* Task pénible instructions */}
      {!success && penalty === 2 && (
        <div className="card" style={{ width: '100%', marginBottom: 20, background: 'var(--dark3)' }}>
          <div style={{ fontSize: 13, color: 'var(--muted)', lineHeight: 1.6 }}>
            Ta pénalité : complète une tâche difficile que tu évites. Pompes, appel difficile, action reportée.<br /><br />
            <span style={{ color: 'var(--text)', fontWeight: 500 }}>Tu peux revenir quand c'est fait.</span>
          </div>
        </div>
      )}

      {/* Stats update */}
      <div className="card" style={{ width: '100%', marginBottom: 'auto' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <div>
            <div style={{ fontSize: 11, color: 'var(--muted)', textTransform: 'uppercase', letterSpacing: '0.07em', marginBottom: 4 }}>Streak</div>
            <div className="mono" style={{ fontSize: 22, fontWeight: 700 }}>{user?.streak || 0}</div>
          </div>
          <div style={{ textAlign: 'right' }}>
            <div style={{ fontSize: 11, color: 'var(--muted)', textTransform: 'uppercase', letterSpacing: '0.07em', marginBottom: 4 }}>Taux de réussite</div>
            <div className="mono" style={{ fontSize: 22, fontWeight: 700 }}>
              {user?.totalSessions > 0 ? Math.round((user.successSessions / user.totalSessions) * 100) : 0}%
            </div>
          </div>
        </div>
      </div>

      <button
        className={`btn ${success ? 'btn-green' : 'btn-danger'}`}
        onClick={onDone}
        style={{ width: '100%', marginTop: 24, fontSize: 16, padding: '18px' }}
      >
        {success ? 'Continuer →' : 'Revenir à l\'accueil'}
      </button>
    </div>
  )
}
