'use client'
import { useState } from 'react'

const PENALTIES = [
  { id: 1, label: 'Blocage apps — 2h', desc: 'Écran de blocage pendant 2 heures', icon: '🔒' },
  { id: 2, label: 'Tâche pénible', desc: 'Pompes, appel difficile, action évitée', icon: '💪' },
  { id: 3, label: 'Mise financière', desc: 'Argent vers une cause détestée (Stripe — bientôt)', icon: '💸' },
  { id: 4, label: 'Blocage apps — 12h', desc: 'Journée entière impactée', icon: '💀' },
  { id: 5, label: 'Reset + Dette', desc: 'Perte streak + downgrade de niveau', icon: '☠️' },
]

export default function OnboardingScreen({ onComplete }) {
  const [step, setStep] = useState(0)
  const [name, setName] = useState('')
  const [penalty, setPenalty] = useState(null)
  const [task, setTask] = useState('')

  const handleComplete = () => {
    onComplete({
      name,
      penalty,
      level: 1,
      streak: 0,
      totalSessions: 0,
      successSessions: 0,
      failSessions: 0,
      activePenalty: penalty,
      createdAt: new Date().toISOString(),
    })
  }

  return (
    <div style={{ flex: 1, padding: '24px 20px', display: 'flex', flexDirection: 'column' }}>

      {step === 0 && (
        <div className="animate-in" style={{ flex: 1, display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
          <div style={{ marginBottom: 48 }}>
            <div className="mono" style={{ fontSize: 48, fontWeight: 700, marginBottom: 8 }}>Lockt.</div>
            <div style={{ fontSize: 16, color: 'var(--muted)', lineHeight: 1.6 }}>
              Pas un coach.<br />Un contrat.
            </div>
          </div>
          <div style={{ marginBottom: 32 }}>
            {['Pas de motivation vide.', 'Pas de "tu peux le faire".', 'Juste des conséquences réelles.'].map((t, i) => (
              <div key={i} style={{ display: 'flex', gap: 12, alignItems: 'center', marginBottom: 16 }}>
                <div style={{ width: 6, height: 6, borderRadius: '50%', background: 'var(--red)', flexShrink: 0 }} />
                <span style={{ fontSize: 15, color: 'var(--text)' }}>{t}</span>
              </div>
            ))}
          </div>
          <button className="btn btn-primary" onClick={() => setStep(1)}>Commencer</button>
        </div>
      )}

      {step === 1 && (
        <div className="animate-in" style={{ flex: 1, display: 'flex', flexDirection: 'column', paddingTop: 40 }}>
          <div style={{ marginBottom: 32 }}>
            <div style={{ fontSize: 13, color: 'var(--muted)', marginBottom: 8, textTransform: 'uppercase', letterSpacing: '0.08em', fontWeight: 500 }}>Étape 1 / 2</div>
            <div style={{ fontSize: 24, fontWeight: 600, marginBottom: 8 }}>Comment tu t'appelles ?</div>
            <div style={{ fontSize: 14, color: 'var(--muted)' }}>Lockt s'en souvient. Il ne t'oublie pas quand tu rates.</div>
          </div>
          <div style={{ marginBottom: 'auto' }}>
            <input
              type="text"
              placeholder="Ton prénom"
              value={name}
              onChange={e => setName(e.target.value)}
              autoFocus
              style={{ fontSize: 18, padding: '16px' }}
            />
          </div>
          <button
            className="btn btn-primary"
            disabled={!name.trim()}
            onClick={() => setStep(2)}
            style={{ marginTop: 24 }}
          >
            Continuer
          </button>
        </div>
      )}

      {step === 2 && (
        <div className="animate-in" style={{ flex: 1, display: 'flex', flexDirection: 'column', paddingTop: 40 }}>
          <div style={{ marginBottom: 24 }}>
            <div style={{ fontSize: 13, color: 'var(--muted)', marginBottom: 8, textTransform: 'uppercase', letterSpacing: '0.08em', fontWeight: 500 }}>Étape 2 / 2</div>
            <div style={{ fontSize: 22, fontWeight: 600, marginBottom: 8 }}>Choisis ta pénalité</div>
            <div style={{ fontSize: 13, color: 'var(--muted)', lineHeight: 1.5 }}>
              Tu choisis maintenant, à froid. Impossible de changer pendant une session active.
            </div>
          </div>
          <div style={{ flex: 1, overflowY: 'auto', marginBottom: 20 }}>
            {PENALTIES.map(p => (
              <div
                key={p.id}
                onClick={() => setPenalty(p.id)}
                style={{
                  display: 'flex', alignItems: 'center', gap: 14,
                  padding: '16px', marginBottom: 10,
                  background: penalty === p.id ? 'var(--red-bg)' : 'var(--dark2)',
                  border: `1px solid ${penalty === p.id ? 'var(--red)' : 'var(--border)'}`,
                  borderRadius: 'var(--radius)',
                  cursor: 'pointer',
                  transition: 'all 0.15s',
                }}
              >
                <div style={{ fontSize: 22, width: 36, textAlign: 'center' }}>{p.icon}</div>
                <div style={{ flex: 1 }}>
                  <div style={{ fontSize: 14, fontWeight: 600, color: penalty === p.id ? 'var(--red)' : 'var(--text)', marginBottom: 2 }}>{p.label}</div>
                  <div style={{ fontSize: 12, color: 'var(--muted)' }}>{p.desc}</div>
                </div>
                {penalty === p.id && (
                  <div style={{ width: 20, height: 20, borderRadius: '50%', background: 'var(--red)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 11, color: 'white', fontWeight: 700 }}>✓</div>
                )}
              </div>
            ))}
          </div>
          <button
            className="btn btn-danger"
            disabled={!penalty}
            onClick={handleComplete}
          >
            Je signe le contrat
          </button>
        </div>
      )}
    </div>
  )
}
