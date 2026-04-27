'use client'
import { useState } from 'react'

export default function ConsentScreen({ contract, onAccept, onBack }) {
  const [check1, setCheck1] = useState(false)
  const [check2, setCheck2] = useState(false)
  const canAccept = check1 && check2

  const durationLabel = contract?.duration >= 60
    ? `${Math.floor(contract.duration / 60)}h${contract.duration % 60 > 0 ? contract.duration % 60 + 'min' : ''}`
    : `${contract?.duration}min`

  return (
    <div style={{ flex: 1, display: 'flex', flexDirection: 'column', padding: '0 20px 32px' }}>

      {/* Header */}
      <div style={{ padding: '20px 0 24px', display: 'flex', alignItems: 'center', gap: 16 }}>
        <button onClick={onBack} style={{ background: 'none', border: 'none', color: 'var(--muted)', fontSize: 20, cursor: 'pointer', padding: 4 }}>←</button>
        <div className="mono" style={{ fontSize: 18, fontWeight: 700 }}>Contrat</div>
      </div>

      {/* Contract summary */}
      <div className="card" style={{ marginBottom: 24 }}>
        <div style={{ fontSize: 11, color: 'var(--muted)', textTransform: 'uppercase', letterSpacing: '0.07em', marginBottom: 10 }}>Tu t'engages à</div>
        <div style={{ fontSize: 16, fontWeight: 600, marginBottom: 12, lineHeight: 1.4 }}>"{contract?.task}"</div>
        <div style={{ display: 'flex', gap: 12 }}>
          <div style={{ flex: 1, background: 'var(--dark3)', borderRadius: 8, padding: '10px 12px', textAlign: 'center' }}>
            <div className="mono" style={{ fontSize: 18, fontWeight: 700 }}>{durationLabel}</div>
            <div style={{ fontSize: 11, color: 'var(--muted)', marginTop: 2 }}>Durée</div>
          </div>
          <div style={{ flex: 1, background: 'var(--red-bg)', border: '1px solid var(--red-dark)', borderRadius: 8, padding: '10px 12px', textAlign: 'center' }}>
            <div style={{ fontSize: 16 }}>
              {contract?.penalty === 1 && '🔒'}
              {contract?.penalty === 2 && '💪'}
              {contract?.penalty === 3 && '💸'}
              {contract?.penalty === 4 && '💀'}
              {contract?.penalty === 5 && '☠️'}
            </div>
            <div style={{ fontSize: 11, color: 'var(--red)', marginTop: 2 }}>Pénalité</div>
          </div>
        </div>
      </div>

      {/* Legal text */}
      <div style={{
        background: 'var(--dark3)',
        border: '1px solid var(--border)',
        borderRadius: 'var(--radius)',
        padding: '16px',
        marginBottom: 20,
        fontSize: 13,
        color: 'var(--muted)',
        lineHeight: 1.7,
      }}>
        Je choisis volontairement de mettre un engagement en jeu pour renforcer ma discipline. Si j'échoue, la pénalité choisie sera appliquée automatiquement. Je comprends que cette action est initiée par moi, sans obligation, et fait partie du contrat que j'accepte. <span style={{ color: 'var(--text)', fontWeight: 500 }}>Une fois le contrat validé et la session commencée, la mise ne peut plus être annulée, sauf en cas d'erreur technique avérée.</span>
      </div>

      {/* Checkboxes */}
      <div style={{ marginBottom: 24 }}>
        <div
          className={`checkbox-row ${check1 ? 'checked' : ''}`}
          onClick={() => setCheck1(!check1)}
          style={{ marginBottom: 12 }}
        >
          <div className="checkbox-box">
            <span className="check-mark">✓</span>
          </div>
          <span className="checkbox-text">
            Je comprends que la pénalité est irréversible en cas d'échec et ne peut pas être annulée.
          </span>
        </div>

        <div
          className={`checkbox-row ${check2 ? 'checked' : ''}`}
          onClick={() => setCheck2(!check2)}
        >
          <div className="checkbox-box">
            <span className="check-mark">✓</span>
          </div>
          <span className="checkbox-text">
            Je confirme que cette décision est volontaire et qu'aucune obligation extérieure ne m'y contraint.
          </span>
        </div>
      </div>

      {/* CTA */}
      <div style={{ marginTop: 'auto' }}>
        {!canAccept && (
          <div style={{ textAlign: 'center', fontSize: 12, color: 'var(--muted)', marginBottom: 12 }}>
            Coche les deux cases pour activer le contrat
          </div>
        )}
        <button
          className="btn btn-danger"
          disabled={!canAccept}
          onClick={onAccept}
          style={{ fontSize: 16, padding: '18px', opacity: canAccept ? 1 : 0.4 }}
        >
          Je comprends et j'accepte
        </button>
      </div>
    </div>
  )
}
