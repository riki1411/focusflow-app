import { initialTasks } from '../data/tasks'
import { PieChart, Pie, Cell, Tooltip, Legend, BarChart, Bar, XAxis, YAxis, CartesianGrid } from 'recharts'

const COLORS = ['#6c63ff', '#ff6b6b', '#ffd93d']
const PRIORITY_COLORS = ['#ff6b6b', '#ffd93d', '#6c63ff']

function Statistics({ darkMode }) {
  const tasks = JSON.parse(localStorage.getItem('focusflow-tasks')) || initialTasks

  const statusData = [
    { name: 'לביצוע', value: tasks.filter(t => t.status === 'todo').length },
    { name: 'בתהליך', value: tasks.filter(t => t.status === 'in-progress').length },
    { name: 'הושלם', value: tasks.filter(t => t.status === 'done').length },
  ]

  const priorityData = [
    { name: 'גבוהה', value: tasks.filter(t => t.priority === 'high').length },
    { name: 'בינונית', value: tasks.filter(t => t.priority === 'medium').length },
    { name: 'נמוכה', value: tasks.filter(t => t.priority === 'low').length },
  ]

  const timeData = tasks.map(t => ({
    name: t.title.length > 10 ? t.title.slice(0, 10) + '...' : t.title,
    משוער: t.estimatedTime,
    בפועל: t.actualTime,
  }))

  const avgEstimated = Math.round(tasks.reduce((sum, t) => sum + t.estimatedTime, 0) / tasks.length)
  const avgActual = Math.round(tasks.reduce((sum, t) => sum + t.actualTime, 0) / tasks.length)

  const card = { backgroundColor: darkMode ? '#16213e' : 'white', padding: '24px', borderRadius: '12px', boxShadow: '0 2px 8px rgba(0,0,0,0.1)' }

  return (
    <div className="page" style={{ color: darkMode ? '#eee' : '#333' }}>
      <h1 style={{ marginBottom: '24px' }}>סטטיסטיקות</h1>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '16px', marginBottom: '24px' }}>
        <div style={{ ...card, textAlign: 'center' }}>
          <div style={{ fontSize: '36px', fontWeight: 'bold', color: '#6c63ff' }}>{tasks.length}</div>
          <div style={{ color: darkMode ? '#aaa' : '#666', marginTop: '4px' }}>סה"כ משימות</div>
        </div>
        <div style={{ ...card, textAlign: 'center' }}>
          <div style={{ fontSize: '36px', fontWeight: 'bold', color: '#6c63ff' }}>{avgEstimated}</div>
          <div style={{ color: darkMode ? '#aaa' : '#666', marginTop: '4px' }}>זמן משוער ממוצע (דקות)</div>
        </div>
        <div style={{ ...card, textAlign: 'center' }}>
          <div style={{ fontSize: '36px', fontWeight: 'bold', color: '#6c63ff' }}>{avgActual}</div>
          <div style={{ color: darkMode ? '#aaa' : '#666', marginTop: '4px' }}>זמן בפועל ממוצע (דקות)</div>
        </div>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '24px', marginBottom: '24px' }}>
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
          <h2 style={{ marginBottom: '16px' }}>עדיפות משימות</h2>
          <PieChart width={300} height={250}>
            <Pie data={priorityData} cx={150} cy={110} outerRadius={80} dataKey="value" label>
              {priorityData.map((_, i) => <Cell key={i} fill={PRIORITY_COLORS[i]} />)}
            </Pie>
            <Tooltip />
            <Legend />
          </PieChart>
        </div>
      </div>

      <div style={card}>
        <h2 style={{ marginBottom: '16px' }}>זמן משוער vs בפועל</h2>
        <BarChart width={600} height={250} data={timeData}>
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
  )
}

export default Statistics