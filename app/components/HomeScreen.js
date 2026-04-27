'use client'

const LEVELS = ['', 'Recruit', 'Operator', 'Elite']
const LEVEL_COLORS = ['', 'var(--green)', 'var(--purple)', 'var(--amber)']

export default function HomeScreen({ user, onNewContract, onDashboard }) {
  const level = user?.level || 1
  const streak = user?.streak || 0
  const total = user?.totalSessions || 0
  const success = user?.successSessions || 0
  const rate = total > 0 ? Math.round((success / total) * 100) : 0

  return (
    <div style={{ flex: 1, display: 'flex', flexDirection: 'column', padding: '0 20px 32px' }}>

      {/* Header */}
      <div style={{ padding: '20px 0 24px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <div className="mono" style={{ fontSize: 26, fontWeight: 700 }}>Lockt.</div>
        <button
          onClick={onDashboard}
          style={{ background: 'var(--dark2)', border: '1px solid var(--border)', borderRadius: 10, padding: '8px 14px', color: 'var(--muted)', fontSize: 13, cursor: 'pointer' }}
        >
          Stats
        </button>
      </div>

      {/* Greeting */}
      <div style={{ marginBottom: 28 }}>
        <div style={{ fontSize: 22, fontWeight: 600, marginBottom: 6 }}>
          {user?.name || 'Utilisateur'}.
        </div>
        <div style={{ display: 'flex', gap: 8, alignItems: 'center', flexWrap: 'wrap' }}>
          <span className="badge" style={{ background: 'var(--dark2)', color: LEVEL_COLORS[level], border: `1px solid ${LEVEL_COLORS[level]}` }}>
            {LEVELS[level]}
          </span>
          {streak > 0 && (
            <span style={{ fontSize: 13, color: 'var(--muted)' }}>
              🔥 {streak} session{streak > 1 ? 's' : ''} consécutive{streak > 1 ? 's' : ''}
            </span>
          )}
        </div>
      </div>

      {/* Stats row */}
      {total > 0 && (
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: 10, marginBottom: 28 }}>
          {[
            { label: 'Sessions', value: total },
            { label: 'Réussites', value: success },
            { label: 'Taux', value: `${rate}%` },
          ].map(s => (
            <div key={s.label} className="card" style={{ padding: '14px 12px', textAlign: 'center' }}>
              <div className="mono" style={{ fontSize: 22, fontWeight: 700, marginBottom: 4 }}>{s.value}</div>
              <div style={{ fontSize: 11, color: 'var(--muted)', textTransform: 'uppercase', letterSpacing: '0.06em' }}>{s.label}</div>
            </div>
          ))}
        </div>
      )}

      {/* Level progress */}
      {level < 3 && (
        <div className="card" style={{ marginBottom: 28 }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 10 }}>
            <span style={{ fontSize: 13, color: 'var(--muted)' }}>Progression vers {LEVELS[level + 1]}</span>
            <span style={{ fontSize: 13, color: 'var(--muted)' }}>{streak} / {level === 1 ? 5 : 15}</span>
          </div>
          <div style={{ height: 4, background: 'var(--dark3)', borderRadius: 99 }}>
            <div style={{
              height: '100%',
              width: `${Math.min(100, (streak / (level === 1 ? 5 : 15)) * 100)}%`,
              background: LEVEL_COLORS[level],
              borderRadius: 99,
              transition: 'width 0.3s ease',
            }} />
          </div>
        </div>
      )}

      {/* Spacer */}
      <div style={{ flex: 1 }} />

      {/* Coach message */}
      <div className="card card-red" style={{ marginBottom: 20, padding: '16px 20px' }}>
        <div style={{ fontSize: 13, color: 'var(--red)', fontWeight: 600, marginBottom: 6, textTransform: 'uppercase', letterSpacing: '0.06em' }}>Coach</div>
        <div style={{ fontSize: 14, color: 'var(--muted)', lineHeight: 1.6 }}>
          {total === 0
            ? "Premier contrat. Tu decides maintenant. Après, c'est le contrat qui decide pour toi."
            : streak >= 3
            ? `${streak} sessions d'affilée. Continue. Ne t'arrête pas là.`
            : "Prêt pour une nouvelle session ? Le seul moment où tu peux décider, c'est maintenant."}
        </div>
      </div>

      {/* CTA */}
      <button className="btn btn-danger" onClick={onNewContract} style={{ fontSize: 16, padding: '18px' }}>
        Nouveau contrat
      </button>
    </div>
  )
}
