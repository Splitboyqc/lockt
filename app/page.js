'use client'
import { useState, useEffect } from 'react'
import { supabase } from './lib/supabase'
import OnboardingScreen from './components/OnboardingScreen'
import HomeScreen from './components/HomeScreen'
import ContractScreen from './components/ContractScreen'
import ConsentScreen from './components/ConsentScreen'
import SessionScreen from './components/SessionScreen'
import ResultScreen from './components/ResultScreen'
import DashboardScreen from './components/DashboardScreen'
import LockScreen from './components/LockScreen'

export default function App() {
  const [screen, setScreen] = useState('loading')
  const [user, setUser] = useState(null)
  const [contract, setContract] = useState(null)
  const [activeSession, setActiveSession] = useState(null)
  const [lockActive, setLockActive] = useState(false)
  const [lockEnds, setLockEnds] = useState(null)

  useEffect(() => {
    // Check local user
    const stored = localStorage.getItem('lockt_user')
    if (stored) {
      setUser(JSON.parse(stored))
      // Check if lock is active
      const lockData = localStorage.getItem('lockt_lock')
      if (lockData) {
        const lock = JSON.parse(lockData)
        if (new Date(lock.endsAt) > new Date()) {
          setLockActive(true)
          setLockEnds(new Date(lock.endsAt))
          setScreen('lock')
          return
        } else {
          localStorage.removeItem('lockt_lock')
        }
      }
      // Check active session
      const sessionData = localStorage.getItem('lockt_session')
      if (sessionData) {
        const session = JSON.parse(sessionData)
        if (new Date(session.deadline) > new Date()) {
          setActiveSession(session)
          setScreen('session')
          return
        } else {
          localStorage.removeItem('lockt_session')
        }
      }
      setScreen('home')
    } else {
      setScreen('onboarding')
    }
  }, [])

  const handleOnboardingComplete = (userData) => {
    localStorage.setItem('lockt_user', JSON.stringify(userData))
    setUser(userData)
    setScreen('home')
  }

  const handleCreateContract = (contractData) => {
    setContract(contractData)
    setScreen('consent')
  }

  const handleConsentAccepted = () => {
    const session = {
      ...contract,
      startedAt: new Date().toISOString(),
      deadline: new Date(Date.now() + contract.duration * 60 * 1000).toISOString(),
      id: Date.now().toString(),
    }
    localStorage.setItem('lockt_session', JSON.stringify(session))
    setActiveSession(session)
    setScreen('session')
  }

  const handleSessionEnd = (success) => {
    localStorage.removeItem('lockt_session')
    if (!success) {
      applyPenalty(activeSession.penalty)
    }
    const result = {
      success,
      session: activeSession,
      penalty: success ? null : activeSession.penalty,
    }
    setContract(result)
    updateUserStats(success)
    setScreen('result')
  }

  const applyPenalty = (penaltyLevel) => {
    let lockHours = 0
    if (penaltyLevel === 1) lockHours = 2
    if (penaltyLevel === 4) lockHours = 12
    if (lockHours > 0) {
      const endsAt = new Date(Date.now() + lockHours * 60 * 60 * 1000)
      localStorage.setItem('lockt_lock', JSON.stringify({ endsAt: endsAt.toISOString(), hours: lockHours }))
    }
    // Level 5: downgrade
    if (penaltyLevel === 5) {
      const u = JSON.parse(localStorage.getItem('lockt_user'))
      if (u.level > 1) u.level -= 1
      u.streak = 0
      localStorage.setItem('lockt_user', JSON.stringify(u))
      setUser(u)
    }
  }

  const updateUserStats = (success) => {
    const u = JSON.parse(localStorage.getItem('lockt_user') || '{}')
    if (success) {
      u.streak = (u.streak || 0) + 1
      u.totalSessions = (u.totalSessions || 0) + 1
      u.successSessions = (u.successSessions || 0) + 1
      // Level up
      if (u.streak >= 15 && u.level < 3) u.level = 3
      else if (u.streak >= 5 && u.level < 2) u.level = 2
    } else {
      u.totalSessions = (u.totalSessions || 0) + 1
      u.failSessions = (u.failSessions || 0) + 1
      // Level 5 penalty
      if (u.activePenalty === 5) {
        u.streak = 0
        if (u.level > 1) u.level -= 1
      } else {
        u.streak = 0
      }
    }
    localStorage.setItem('lockt_user', JSON.stringify(u))
    setUser(u)
  }

  const handleResultDone = () => {
    const u = JSON.parse(localStorage.getItem('lockt_user') || '{}')
    setUser(u)
    const lockData = localStorage.getItem('lockt_lock')
    if (lockData) {
      const lock = JSON.parse(lockData)
      if (new Date(lock.endsAt) > new Date()) {
        setLockEnds(new Date(lock.endsAt))
        setLockActive(true)
        setScreen('lock')
        return
      }
    }
    setScreen('home')
  }

  if (screen === 'loading') {
    return (
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', height: '100vh' }}>
        <span className="mono" style={{ fontSize: 32, fontWeight: 700, color: 'var(--text)' }}>Lockt.</span>
      </div>
    )
  }

  if (screen === 'lock') return <LockScreen endsAt={lockEnds} onUnlock={() => { localStorage.removeItem('lockt_lock'); setScreen('home') }} />
  if (screen === 'onboarding') return <OnboardingScreen onComplete={handleOnboardingComplete} />
  if (screen === 'home') return <HomeScreen user={user} onNewContract={() => setScreen('contract')} onDashboard={() => setScreen('dashboard')} />
  if (screen === 'contract') return <ContractScreen user={user} onSubmit={handleCreateContract} onBack={() => setScreen('home')} />
  if (screen === 'consent') return <ConsentScreen contract={contract} onAccept={handleConsentAccepted} onBack={() => setScreen('contract')} />
  if (screen === 'session') return <SessionScreen session={activeSession} onEnd={handleSessionEnd} />
  if (screen === 'result') return <ResultScreen data={contract} user={user} onDone={handleResultDone} />
  if (screen === 'dashboard') return <DashboardScreen user={user} onBack={() => setScreen('home')} />
}
