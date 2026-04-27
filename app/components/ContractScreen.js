'use client'
import { useState } from 'react'

const DURATIONS = [
  { label: '30 min', value: 30 },
  { label: '1h', value: 60 },
  { label: '1h30', value: 90 },
  { label: '2h', value: 120 },
  { label: '3h', value: 180 },
]

export default function ContractScreen({ user, onSubmit, onBack }) {
  const [task, setTask] = useState('')
  const [duration, setDuration] = useState(60)

  const handleSubmit = () => {
    onSubmit({
      task: task.trim(),
      duration,
      penalty: user?.activePenalty || 1,
      userName: user?.name,
    })
  }

  return (
    <div style={{ flex: 1, display: 'flex', flexDirection: 'column', padding: '0 20px 32px' }}>

      {/* Header */}
      <div style={{ padding: '20px 0 28px', display: 'flex', alignItems: 'center', gap: 16 }}>
        <button onClick={onBack} style={{ background: 'none', border: 'none', color: 'var(--muted)', fontSize: 20, cursor: 'pointer', padding: 4 }}>←</button>
        <div>
          <div className="mono" style={{ fontSize: 18, fontWeight: 700 }}>Nouveau contrat</div>
          <div style={{ fontSize: 12, color: 'var(--muted)' }}>Définis ta session. Signe. Travaille.</div>
        </div>
      </div>

      {/* Task */}
      <div style={{ marginBottom: 28 }}>
        <label>Ta tâche aujourd'hui</label>
        <textarea
          placeholder="Sois précis. Pas 'travailler sur mon projet'. Dis exactement quoi."
          value={task}
          onChange={e => setTask(e.target.value)}
          rows={4}
          style={{ resize: 'none', lineHeight: 1.5 }}
        />
        <div style={{ fontSize: 12, color: 'var(--muted)', marginTop: 8 }}>
          Plus c'est précis, plus le contrat est honnête.
        </div>
      </div>

      {/* Duration */}
      <div style={{ marginBottom: 28 }}>
        <label>Durée de travail déclarée</label>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(5, 1fr)', gap: 8 }}>
          {DURATIONS.map(d => (
            <button
              key={d.value}
              onClick={() => setDuration(d.value)}
              style={{
                padding: '12px 4px',
                borderRadius: 'var(--radius-sm)',
                border: `1px solid ${duration === d.value ? 'var(--red)' : 'var(--border)'}`,
                background: duration === d.value ? 'var(--red-bg)' : 'var(--dark2)',
                color: duration === d.value ? 'var(--red)' : 'var(--muted)',
                fontSize: 13,
                fontWeight: 600,
                cursor: 'pointer',
                transition: 'all 0.15s',
              }}
            >
              {d.label}
            </button>
          ))}
        </div>
      </div>

      {/* Penalty reminder */}
      <div className="card" style={{ marginBottom: 'auto', padding: '14px 16px' }}>
        <div style={{ fontSize: 11, color: 'var(--muted)', textTransform: 'uppercase', letterSpacing: '0.07em', marginBottom: 6 }}>Pénalité active</div>
        <div style={{ fontSize: 14, color: 'var(--text)' }}>
          {user?.activePenalty === 1 && '🔒 Blocage apps — 2h'}
          {user?.activePenalty === 2 && '💪 Tâche pénible imposée'}
          {user?.activePenalty === 3 && '💸 Mise financière Stripe'}
          {user?.activePenalty === 4 && '💀 Blocage apps — 12h'}
          {user?.activePenalty === 5 && '☠️ Reset + Downgrade de niveau'}
        </div>
        <div style={{ fontSize: 12, color: 'var(--muted)', marginTop: 4 }}>
          Configurée à l'onboarding. Irréversible pendant la session.
        </div>
      </div>

      {/* Submit */}
      <button
        className="btn btn-danger"
        disabled={!task.trim()}
        onClick={handleSubmit}
        style={{ marginTop: 24, fontSize: 16, padding: '18px' }}
      >
        Continuer vers le contrat →
      </button>
    </div>
  )
}
