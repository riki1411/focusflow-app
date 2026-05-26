import { useState } from 'react'
import { BrowserRouter, Routes, Route, NavLink } from 'react-router-dom'
import Dashboard from './pages/Dashboard'
import Tasks from './pages/Tasks'
import Calendar from './pages/Calendar'
import Statistics from './pages/Statistics'
import './App.css'

function App() {
  const [darkMode, setDarkMode] = useState(false)

  return (
    <div className={darkMode ? 'dark' : ''} style={{ minHeight: '100vh', backgroundColor: darkMode ? '#1a1a2e' : '#f5f5f5' }}>
      <BrowserRouter>
        <nav className="navbar" style={{ backgroundColor: darkMode ? '#16213e' : 'white' }}>
          <NavLink to="/">Dashboard</NavLink>
          <NavLink to="/tasks">Tasks</NavLink>
          <NavLink to="/calendar">Calendar</NavLink>
          <NavLink to="/statistics">Statistics</NavLink>
          <button onClick={() => setDarkMode(!darkMode)}
            style={{ marginRight: 'auto', backgroundColor: darkMode ? '#ffd93d' : '#333', color: darkMode ? '#333' : 'white', border: 'none', padding: '8px 16px', borderRadius: '8px', cursor: 'pointer', fontSize: '14px' }}>
            {darkMode ? '☀️ בהיר' : '🌙 כהה'}
          </button>
        </nav>
        <Routes>
          <Route path="/" element={<Dashboard darkMode={darkMode} />} />
          <Route path="/tasks" element={<Tasks darkMode={darkMode} />} />
          <Route path="/calendar" element={<Calendar darkMode={darkMode} />} />
          <Route path="/statistics" element={<Statistics darkMode={darkMode} />} />
        </Routes>
      </BrowserRouter>
    </div>
  )
}

export default App