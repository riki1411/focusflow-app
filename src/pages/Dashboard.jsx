import { useState, useEffect } from 'react'
import { initialTasks } from '../data/tasks'
import { PieChart, Pie, Cell, Tooltip, Legend, BarChart, Bar, XAxis, YAxis, CartesianGrid } from 'recharts'

const COLORS = ['#6c63ff', '#ff6b6b', '#ffd93d']

function Dashboard({ darkMode }) {
  const [tasks, setTasks] = useState(() => {
    const saved = localStorage.getItem('focusflow-tasks')
    return saved ? JSON.parse(saved) : initialTasks
  })
  const [timer, setTimer] = useState(0)
  const [running, setRunning] = useState(false)

  useEffect(() => {
    let interval
    if (running) {
      interval = setInterval(() => setTimer(t => t + 1), 1000)
    }
    return () => clearInterval(interval)
  }, [running])

  function formatTime(seconds) {
    const m = String(Math.floor(seconds / 60)).padStart(2, '0')
    const s = String(seconds % 60).padStart(2, '0')
    return `${m}:${s}`
  }

  const statusData = [
    { name: 'לביצוע', value: tasks.filter(t => t.status === 'todo').length },
    { name: 'בתהליך', value: tasks.filter(t => t.status === 'in-progress').length },
    { name: 'הושלם', value: tasks.filter(t => t.status === 'done').length },
  ]

  const timeData = tasks.map(t => ({
    name: t.title.length > 10 ? t.title.slice(0, 10) + '...' : t.title,
    משוער: t.estimatedTime,
    בפועל: t.actualTime,
  }))

  const card = { backgroundColor: darkMode ? '#16213e' : 'white', padding: '24px', borderRadius: '12px', boxShadow: '0 2px 8px rgba(0,0,0,0.1)' }

  return (
    <div className="page" style={{ color: darkMode ? '#eee' : '#333' }}>
      <h1 style={{ marginBottom: '24px' }}>Dashboard</h1>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '24px', marginBottom: '24px' }}>
        <div style={card}>
          <h2 style={{ marginBottom: '16px' }}>⏱ טיימר</h2>
          <select style={{ width: '100%', padding: '10px', borderRadius: '8px', border: '1px solid #ddd', marginBottom: '16px', fontSize: '16px', backgroundColor: darkMode ? '#0f3460' : 'white', color: darkMode ? '#eee' : '#333' }}>
            <option value="">בחר משימה</option>
            {tasks.map(t => <option key={t.id} value={t.title}>{t.title}</option>)}
          </select>
          <div style={{ fontSize: '48px', fontWeight: 'bold', textAlign: 'center', color: '#6c63ff', marginBottom: '16px' }}>
            {formatTime(timer)}
          </div>
          <div style={{ display: 'flex', gap: '12px', justifyContent: 'center' }}>
            <button onClick={() => setRunning(!running)} style={{ backgroundColor: running ? '#ff6b6b' : '#6c63ff', color: 'white', border: 'none', padding: '10px 24px', borderRadius: '8px', cursor: 'pointer', fontSize: '16px' }}>
              {running ? 'עצור' : 'התחל'}
            </button>
            <button onClick={() => { setTimer(0); setRunning(false) }} style={{ backgroundColor: darkMode ? '#0f3460' : '#eee', color: darkMode ? '#eee' : '#333', border: 'none', padding: '10px 24px', borderRadius: '8px', cursor: 'pointer', fontSize: '16px' }}>
              אפס
            </button>
          </div>
        </div>

        <div style={card}>
          <h2 style={{ marginBottom: '16px' }}>📋 משימות</h2>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
            {tasks.slice(0, 4).map(task => (
              <div key={task.id} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '10px', backgroundColor: darkMode ? '#0f3460' : '#f9f9f9', borderRadius: '8px' }}>
                <span style={{ fontSize: '14px' }}>{task.title}</span>
                <span style={{ fontSize: '12px', backgroundColor: task.status === 'done' ? '#e0f0e0' : task.status === 'in-progress' ? '#fff3cd' : '#f0f0f0', color: '#333', padding: '4px 8px', borderRadius: '20px' }}>
                  {task.status === 'done' ? 'הושלם' : task.status === 'in-progress' ? 'בתהליך' : 'לביצוע'}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '24px' }}>
        <div style={card}>
          <h2 style={{ marginBottom: '16px' }}>סטטוס משימות</h2>
          <PieChart width={300} height={250}>
            <Pie data={statusData} cx={150} cy={110} outerRadius={80} dataKey="value" label>
              {statusData.map((_, i) => <Cell key={i} fill={COLORS[i]} />)}
            </Pie>
            <Tooltip />
            <Legend />
          </PieChart>
        </div>

        <div style={card}>
          <h2 style={{ marginBottom: '16px' }}>זמן משוער vs בפועל</h2>
          <BarChart width={300} height={250} data={timeData}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="name" />
            <YAxis />
            <Tooltip />
            <Legend />
            <Bar dataKey="משוער" fill="#6c63ff" />
            <Bar dataKey="בפועל" fill="#ff6b6b" />
          </BarChart>
        </div>
      </div>
    </div>
  )
}

export default Dashboard