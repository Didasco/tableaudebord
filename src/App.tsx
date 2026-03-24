import React from 'react'
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import DashboardLayout from './layouts/DashboardLayout'
import Dashboard from './pages/Dashboard'
import PlayersList from './pages/PlayersList'
import Competitions from './pages/Competitions'
import Finances from './pages/Finances'
import './App.css'

function App() {
  return (
    <Router>
      <DashboardLayout>
        <Routes>
          <Route path="/" element={<Dashboard />} />
          <Route path="/players" element={<PlayersList />} />
          <Route path="/competitions" element={<Competitions />} />
          <Route path="/finances" element={<Finances />} />
        </Routes>
      </DashboardLayout>
    </Router>
  )
}

export default App
