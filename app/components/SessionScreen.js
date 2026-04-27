'use client'
import { useState, useEffect, useCallback } from 'react'
import { getCoachMessage } from '../lib/coach'

export default function SessionScreen({ session, onEnd }) {
  const [timeLeft, setTimeLeft] = useState(0)
  const [totalTime, setTotalTime] = useState(0)
  const [coachMsg, setCoachMsg] = useState('')
  const [showUrgency, setShowUrgency] = useState(false)
  const [urgencyStep, setUrgencyStep] = useState(0)
  const [urgencyTimer, setUrgencyTimer] = useState(300)
  const [showConfirmEnd, setShowConfirmEnd] = useState(false)
  const [delivered, setDelivered] = useState('')

  useEffect(() => {
    if (!session) return
    const deadline = new Date(session.deadline)
    const total = session.duration * 60
    setTotalTime(total)
    setCoachMsg(getCoachMessage('start'))

    const interval = setInterval(() => {
      const now = new Date()
      const remaining = Math.max(0, Math.floor((deadline - now) / 1000))
      setTimeLeft(remaining)

      // Coach messages at intervals
      const elapsed = total - remaining
      if (elapsed === 60) setCoachMsg(getCoachMessage('start'))
      if (remaining === 1800) setCoachMsg(getCoachMessage('midSession'))
      if (remaining === 600) setCoachMsg(getCoachMessage('warning'))
      if (remaining === 0) {
        clearInterval(interval)
        setShowConfirmEnd(true)
      }
    }, 1000)

    return () => clearInterval(interval)
  }, [session])

  // Urgency timer
  useEffect(() => {
    if (!showUrgency || urgencyStep !== 1) return
    const t = setInterval(() => {
      setUrgencyTimer(p => {
        if (p <= 1) {
          clearInterval(t)
          setUrgencyStep(2)
          return 0
        }
        return p - 1
      })
    }, 1000)
    return () => clearInterval(t)
  }, [showUrgency, urgencyStep])

  const formatTime = (secs) => {
    const h = Math.floor(secs / 3600)
    const m = Math.floor((secs % 3600) / 60)
    const s = secs % 60
    if (h > 0) return `${h}:${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`
    return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`
  }

  const formatUrgency = (secs) => `${String(Math.floor(secs / 60)).padStart(2, '0')}:${String(secs % 60).padStart(2, '0')}`

  const progress = totalTime > 0 ? ((totalTime - timeLeft) / totalTime) * 100 : 0
  const isLow = timeLeft < 600 && timeLeft > 0

  const handleUrgency = () => {
    setCoachMsg(getCoachMessage('cracking'))
    setShowUrgency(true)
    setUrgencyStep(1)
    setUrgencyTimer(300)
  }

  const handleUrgencySuccess = () => {
    setShowUrgency(false)
    setUrgencyStep(0)
    setCoachMsg('5 minutes complétées. Session sauvée. Continue.')
  }

  const handleUrgencyFail = () => {
    setShowUrgency(false)
    onEnd(false)
  }

  // Confirm end modal
  if (showConfirmEnd) {
    return (
      <div style={{ flex: 1, display: 'flex', flexDirection: 'column', padding: '32px 20px', alignItems: 'center', justifyContent: 'center' }}>
        <div style={{ fontSize: 32, marginBottom: 16 }}>⏱</div>
        <div style={{ fontSize: 22, fontWeight: 700, marginBottom: 8, textAlign: 'center' }}>Temps écoulé.</div>
        <div style={{ fontSize: 14, color: 'var(--muted)', marginBottom: 32, textAlign: 'center' }}>As-tu livré ce que tu avais déclaré ?</div>
        <div style={{ width: '100%', marginBottom: 12 }}>
          <textarea
            placeholder="Décris ce que tu as livré concrètement..."
            value={delivered}
            onChange={e => setDelivered(e.target.value)}
            rows={3}
            style={{ resize: 'none' }}
          />
        </div>
        <button
          className="btn btn-green"
          onClick={() => onEnd(true)}
          style={{ marginBottom: 12 }}
          disabled={!delivered.trim()}
        >
          ✓ Oui, j'ai livré
        </button>
        <button className="btn btn-danger" onClick={() => onEnd(false)}>
          ✗ Non, j'ai raté
        </button>
      </div>
    )
  }

  // Urgency mode
  if (showUrgency) {
    return (
      <div style={{ flex: 1, display: 'flex', flexDirection: 'column', padding: '32px 20px' }}>
        <div style={{ textAlign: 'center', marginBottom: 32 }}>
          <div className="badge badge-red" style={{ marginBottom: 16 }}>Mode urgence</div>
          <div style={{ fontSize: 22, fontWeight: 700, marginBottom: 8 }}>5 minutes. Une seule action.</div>
          <div style={{ fontSize: 14, color: 'var(--muted)' }}>
            {urgencyStep === 1 ? "Ferme tout. Fais une chose. Maintenant." : "Les 5 minutes sont passées."}
          </div>
        </div>

        {urgencyStep === 1 && (
          <>
            <div className="card card-red" style={{ marginBottom: 32, textAlign: 'center' }}>
              <div className="mono" style={{ fontSize: 48, fontWeight: 700, color: 'var(--red)' }}>
                {formatUrgency(urgencyTimer)}
              </div>
            </div>
            <div style={{ flex: 1 }} />
            <button className="btn btn-green" onClick={handleUrgencySuccess} style={{ marginBottom: 12 }}>
              ✓ J'ai complété les 5 minutes
            </button>
            <button className="btn btn-ghost" onClick={handleUrgencyFail} style={{ fontSize: 13 }}>
              Abandonner (pénalité s'applique)
            </button>
          </>
        )}

        {urgencyStep === 2 && (
          <>
            <div style={{ flex: 1 }} />
            <button className="btn btn-green" onClick={handleUrgencySuccess} style={{ marginBottom: 12 }}>
              ✓ J'ai complété les 5 minutes
            </button>
            <button className="btn btn-danger" onClick={handleUrgencyFail}>
              Non, j'abandonne
            </button>
          </>
        )}
      </div>
    )
  }

  return (
    <div style={{ flex: 1, display: 'flex', flexDirection: 'column', padding: '0 20px 32px' }}>

      {/* Header */}
      <div style={{ padding: '20px 0 16px', textAlign: 'center' }}>
        <div className="mono" style={{ fontSize: 13, color: 'var(--muted)', textTransform: 'uppercase', letterSpacing: '0.1em' }}>Session active</div>
      </div>

      {/* Timer */}
      <div style={{ textAlign: 'center', marginBottom: 24 }}>
        <div className="mono" style={{
          fontSize: 64,
          fontWeight: 700,
          color: isLow ? 'var(--red)' : 'var(--text)',
          animation: isLow ? 'pulse 1.5s infinite' : 'none',
          letterSpacing: '-2px',
          lineHeight: 1,
          marginBottom: 8,
        }}>
          {formatTime(timeLeft)}
        </div>
        <div style={{ fontSize: 13, color: 'var(--muted)' }}>restantes</div>
      </div>

      {/* Progress bar */}
      <div style={{ height: 4, background: 'var(--dark3)', borderRadius: 99, marginBottom: 24 }}>
        <div style={{
          height: '100%',
          width: `${progress}%`,
          background: isLow ? 'var(--red)' : 'var(--green)',
          borderRadius: 99,
          transition: 'width 1s linear',
        }} />
      </div>

      {/* Task */}
      <div className="card" style={{ marginBottom: 20 }}>
        <div style={{ fontSize: 11, color: 'var(--muted)', textTransform: 'uppercase', letterSpacing: '0.07em', marginBottom: 6 }}>Ta tâche</div>
        <div style={{ fontSize: 15, fontWeight: 500, lineHeight: 1.4 }}>{session?.task}</div>
      </div>

      {/* Coach */}
      <div className="card card-red" style={{ marginBottom: 20, flex: 1 }}>
        <div style={{ fontSize: 11, color: 'var(--red)', textTransform: 'uppercase', letterSpacing: '0.07em', marginBottom: 8, fontWeight: 600 }}>Coach</div>
        <div style={{ fontSize: 14, color: 'var(--muted)', lineHeight: 1.6 }}>{coachMsg}</div>
      </div>

      {/* Urgency button */}
      <button
        className="btn btn-ghost"
        onClick={handleUrgency}
        style={{ marginBottom: 12, fontSize: 14, color: 'var(--amber)', borderColor: 'var(--amber)', borderWidth: 1 }}
      >
        Je suis en train de craquer
      </button>

      {/* End session */}
      <button
        className="btn btn-ghost"
        onClick={() => setShowConfirmEnd(true)}
        style={{ fontSize: 13 }}
      >
        Terminer la session
      </button>
    </div>
  )
}
