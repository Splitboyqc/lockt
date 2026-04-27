'use client'

const LEVELS = ['', 'Recruit', 'Operator', 'Elite']
const LEVEL_COLORS = ['', 'var(--green)', 'var(--purple)', 'var(--amber)']

export default function DashboardScreen({ user, onBack }) {
  const total = user?.totalSessions || 0
  const success = user?.successSessions || 0
  const fail = user?.failSessions || 0
  const streak = user?.streak || 0
  const level = user?.level || 1
  const rate = total > 0 ? Math.round((success / total) * 100) : 0

  const nextLevel = level < 3 ? LEVELS[level + 1] : null
  const sessionsToNext = level === 1 ? Math.max(0, 5 - streak) : level === 2 ? Math.max(0, 15 - streak) : 0

  return (
    <div style={{ flex: 1, display: 'flex', flexDirection: 'column', padding: '0 20px 32px', overflowY: 'auto' }}>

      {/* Header */}
      <div style={{ padding: '20px 0 28px', display: 'flex', alignItems: 'center', gap: 16 }}>
        <button onClick={onBack} style={{ background: 'none', border: 'none', color: 'var(--muted)', fontSize: 20, cursor: 'pointer', padding: 4 }}>←</button>
        <div>
          <div className="mono" style={{ fontSize: 18, fontWeight: 700 }}>Dashboard</div>
          <div style={{ fontSize: 12, color: 'var(--muted)' }}>{user?.name}</div>
        </div>
      </div>

      {/* Level card */}
      <div style={{
        background: 'var(--dark2)',
        border: `1px solid ${LEVEL_COLORS[level]}`,
        borderRadius: 'var(--radius)',
        padding: '20px',
        marginBottom: 20,
      }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 16 }}>
          <div>
            <div style={{ fontSize: 11, color: 'var(--muted)', textTransform: 'uppercase', letterSpacing: '0.07em', marginBottom: 6 }}>Niveau actuel</div>
            <div style={{ fontSize: 24, fontWeight: 700, color: LEVEL_COLORS[level] }}>{LEVELS[level]}</div>
          </div>
          <div style={{ textAlign: 'right' }}>
            <div style={{ fontSize: 11, color: 'var(--muted)', textTransform: 'uppercase', letterSpacing: '0.07em', marginBottom: 6 }}>Streak</div>
            <div className="mono" style={{ fontSize: 24, fontWeight: 700 }}>🔥 {streak}</div>
          </div>
        </div>
        {nextLevel && (
          <>
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 8 }}>
              <span style={{ fontSize: 12, color: 'var(--muted)' }}>Vers {nextLevel}</span>
              <span style={{ fontSize: 12, color: 'var(--muted)' }}>{sessionsToNext} session{sessionsToNext > 1 ? 's' : ''} restante{sessionsToNext > 1 ? 's' : ''}</span>
            </div>
            <div style={{ height: 4, background: 'var(--dark3)', borderRadius: 99 }}>
              <div style={{
                height: '100%',
                width: `${Math.min(100, 100 - (sessionsToNext / (level === 1 ? 5 : 15)) * 100)}%`,
                background: LEVEL_COLORS[level],
                borderRadius: 99,
              }} />
            </div>
          </>
        )}
        {!nextLevel && (
          <div style={{ fontSize: 13, color: 'var(--amber)' }}>Niveau maximum atteint. 🏆</div>
        )}
      </div>

      {/* Stats grid */}
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10, marginBottom: 20 }}>
        {[
          { label: 'Sessions totales', value: total, color: 'var(--text)' },
          { label: 'Taux de réussite', value: `${rate}%`, color: rate >= 70 ? 'var(--green)' : rate >= 40 ? 'var(--amber)' : 'var(--red)' },
          { label: 'Réussites', value: success, color: 'var(--green)' },
          { label: 'Échecs', value: fail, color: 'var(--red)' },
        ].map(s => (
          <div key={s.label} className="card" style={{ textAlign: 'center' }}>
            <div className="mono" style={{ fontSize: 28, fontWeight: 700, color: s.color, marginBottom: 6 }}>{s.value}</div>
            <div style={{ fontSize: 11, color: 'var(--muted)', textTransform: 'uppercase', letterSpacing: '0.06em', lineHeight: 1.3 }}>{s.label}</div>
          </div>
        ))}
      </div>

      {/* Autopsie */}
      {total > 0 && (
        <div className="card card-red" style={{ marginBottom: 20 }}>
          <div style={{ fontSize: 11, color: 'var(--red)', textTransform: 'uppercase', letterSpacing: '0.07em', marginBottom: 10, fontWeight: 600 }}>Autopsie</div>
          {rate >= 80 && <div style={{ fontSize: 14, color: 'var(--text)', lineHeight: 1.6 }}>Taux exceptionnel. Tu es parmi les rares qui tiennent leurs contrats. Continue.</div>}
          {rate >= 50 && rate < 80 && <div style={{ fontSize: 14, color: 'var(--text)', lineHeight: 1.6 }}>Tu réussis plus que tu ne rates. Mais {fail} échec{fail > 1 ? 's' : ''} — chacun a un coût. Identifie ce qui t'a fait rater et élimine-le.</div>}
          {rate < 50 && total >= 3 && <div style={{ fontSize: 14, color: 'var(--text)', lineHeight: 1.6 }}>Tu rates plus que tu ne réussis. Ce n'est pas un problème de volonté. C'est un problème de durée ou de tâche mal déclarée. Recommence avec des sessions plus courtes.</div>}
          {total < 3 && <div style={{ fontSize: 14, color: 'var(--text)', lineHeight: 1.6 }}>Trop tôt pour une analyse. Fais au moins 3 sessions avant de tirer des conclusions.</div>}
        </div>
      )}

      {/* Pénalité configurée */}
      <div className="card" style={{ marginBottom: 20 }}>
        <div style={{ fontSize: 11, color: 'var(--muted)', textTransform: 'uppercase', letterSpacing: '0.07em', marginBottom: 8 }}>Pénalité configurée</div>
        <div style={{ fontSize: 14 }}>
          {user?.activePenalty === 1 && '🔒 Blocage apps — 2h'}
          {user?.activePenalty === 2 && '💪 Tâche pénible imposée'}
          {user?.activePenalty === 3 && '💸 Mise financière Stripe'}
          {user?.activePenalty === 4 && '💀 Blocage apps — 12h'}
          {user?.activePenalty === 5 && '☠️ Reset + Downgrade de niveau'}
        </div>
        <div style={{ fontSize: 12, color: 'var(--muted)', marginTop: 4 }}>
          Choisie à l'onboarding. S'applique à chaque session ratée.
        </div>
      </div>

      {/* Reset button */}
      <button
        className="btn btn-ghost"
        onClick={() => {
          if (confirm('Remettre à zéro toutes les données ?')) {
            localStorage.clear()
            window.location.reload()
          }
        }}
        style={{ fontSize: 12, color: 'var(--muted2)' }}
      >
        Remettre à zéro (reset complet)
      </button>
    </div>
  )
}
