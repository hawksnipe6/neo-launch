import { Routes, Route, Navigate, useLocation } from 'react-router-dom'
import { useState } from 'react'
import Onboarding from './pages/Onboarding'
import Explore from './pages/Explore'
import ProjectDetail from './pages/ProjectDetail'
import Launchpad from './pages/Launchpad'
import Network from './pages/Network'
import Create from './pages/Create'
import Profile from './pages/Profile'
import { BottomNav } from './ui'

function AppContent() {
  const [onboarded, setOnboarded] = useState(!!localStorage.getItem('neo_onboarded'))
  const location = useLocation()

  const hideNav =
    location.pathname === '/onboarding' ||
    location.pathname === '/create' ||
    location.pathname.startsWith('/project/')

  function handleOnboardingComplete() {
    localStorage.setItem('neo_onboarded', '1')
    setOnboarded(true)
  }

  return (
    <div id="app-container">
      <Routes>
        <Route path="/onboarding" element={<Onboarding onComplete={handleOnboardingComplete} />} />
        <Route path="/explore" element={<Explore />} />
        <Route path="/project/:id" element={<ProjectDetail />} />
        <Route path="/launchpad" element={<Launchpad />} />
        <Route path="/network" element={<Network />} />
        <Route path="/create" element={<Create />} />
        <Route path="/profile" element={<Profile />} />
        <Route path="*" element={<Navigate to={onboarded ? '/explore' : '/onboarding'} replace />} />
      </Routes>
      {onboarded && !hideNav && <BottomNav />}
    </div>
  )
}

export default function App() {
  return <AppContent />
}
