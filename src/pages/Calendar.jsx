import { useState } from 'react'
import { initialTasks } from '../data/tasks'

const HOURS = Array.from({ length: 12 }, (_, i) => i + 8)
const DAYS = ['ראשון', 'שני', 'שלישי', 'רביעי', 'חמישי', 'שישי', 'שבת']

function Calendar({ darkMode }) {
  const [tasks] = useState(() => {
    const saved = localStorage.getItem('focusflow-tasks')
    return saved ? JSON.parse(saved) : initialTasks
  })
  const [blocks, setBlocks] = useState([])
  const [showForm, setShowForm] = useState(false)
  const [selectedSlot, setSelectedSlot] = useState(null)
  const [selectedTask, setSelectedTask] = useState('')

  const unassigned = tasks.filter(t => !blocks.find(b => b.taskId === t.id))

  function handleSlotClick(day, hour) {
    setSelectedSlot({ day, hour })
    setShowForm(true)
  }

  function handleAssign() {
    if (!selectedTask || !selectedSlot) return
    const task = tasks.find(t => t.id === Number(selectedTask))
    setBlocks([...blocks, {
      id: Date.now(),
      taskId: task.id,
      title: task.title,
      day: selectedSlot.day,
      hour: selectedSlot.hour,
    }])
    setShowForm(false)
    setSelectedTask('')
  }

  function handleRemoveBlock(id) {
    setBlocks(blocks.filter(b => b.id !== id))
  }

  return (
    <div className="page" style={{ color: darkMode ? '#eee' : '#333' }}>
      <h1 style={{ marginBottom: '24px' }}>לוח שבועי</h1>

      <div style={{ display: 'flex', gap: '24px' }}>
        <div style={{ flex: 1, overflowX: 'auto' }}>
          <table style={{ borderCollapse: 'collapse', width: '100%', backgroundColor: darkMode ? '#16213e' : 'white', borderRadius: '12px', boxShadow: '0 2px 8px rgba(0,0,0,0.1)' }}>
            <thead>
              <tr>
                <th style={{ padding: '12px', borderBottom: `1px solid ${darkMode ? '#0f3460' : '#eee'}`, width: '60px' }}>שעה</th>
                {DAYS.map(day => (
                  <th key={day} style={{ padding: '12px', borderBottom: `1px solid ${darkMode ? '#0f3460' : '#eee'}`, textAlign: 'center' }}>{day}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {HOURS.map(hour => (
                <tr key={hour}>
                  <td style={{ padding: '8px 12px', borderBottom: `1px solid ${darkMode ? '#0f3460' : '#f0f0f0'}`, color: darkMode ? '#aaa' : '#888', fontSize: '13px', textAlign: 'center' }}>{hour}:00</td>
                  {DAYS.map(day => {
                    const block = blocks.find(b => b.day === day && b.hour === hour)
                    return (
                      <td key={day} onClick={() => !block && handleSlotClick(day, hour)}
                        style={{ padding: '4px', borderBottom: `1px solid ${darkMode ? '#0f3460' : '#f0f0f0'}`, borderLeft: `1px solid ${darkMode ? '#0f3460' : '#f0f0f0'}`, height: '48px', cursor: block ? 'default' : 'pointer', backgroundColor: block ? (darkMode ? '#1a1a4e' : '#ede9ff') : 'transparent' }}>
                        {block && (
                          <div style={{ backgroundColor: '#6c63ff', color: 'white', borderRadius: '6px', padding: '4px 8px', fontSize: '12px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                            <span>{block.title.length > 8 ? block.title.slice(0, 8) + '...' : block.title}</span>
                            <span onClick={() => handleRemoveBlock(block.id)} style={{ cursor: 'pointer', marginRight: '4px' }}>✕</span>
                          </div>
                        )}
                      </td>
                    )
                  })}
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div style={{ width: '200px', backgroundColor: darkMode ? '#16213e' : 'white', padding: '16px', borderRadius: '12px', boxShadow: '0 2px 8px rgba(0,0,0,0.1)', height: 'fit-content' }}>
          <h3 style={{ marginBottom: '12px', fontSize: '15px' }}>משימות פנויות</h3>
          {unassigned.length === 0 && <p style={{ fontSize: '13px', color: darkMode ? '#aaa' : '#888' }}>כל המשימות שויכו!</p>}
          {unassigned.map(task => (
            <div key={task.id} style={{ backgroundColor: darkMode ? '#0f3460' : '#f0eeff', padding: '10px', borderRadius: '8px', marginBottom: '8px', fontSize: '13px' }}>
              {task.title}
            </div>
          ))}
        </div>
      </div>

      {showForm && (
        <div style={{ position: 'fixed', top: 0, left: 0, right: 0, bottom: 0, backgroundColor: 'rgba(0,0,0,0.5)', display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 100 }}>
          <div style={{ backgroundColor: darkMode ? '#16213e' : 'white', padding: '32px', borderRadius: '16px', width: '360px', color: darkMode ? '#eee' : '#333' }}>
            <h2 style={{ marginBottom: '16px' }}>שיוך משימה</h2>
            <p style={{ marginBottom: '16px', color: darkMode ? '#aaa' : '#666' }}>יום {selectedSlot?.day} בשעה {selectedSlot?.hour}:00</p>
            <select value={selectedTask} onChange={e => setSelectedTask(e.target.value)}
              style={{ width: '100%', padding: '10px', borderRadius: '8px', border: '1px solid #ddd', fontSize: '16px', marginBottom: '16px', backgroundColor: darkMode ? '#0f3460' : 'white', color: darkMode ? '#eee' : '#333' }}>
              <option value="">בחר משימה</option>
              {unassigned.map(t => <option key={t.id} value={t.id}>{t.title}</option>)}
            </select>
            <div style={{ display: 'flex', gap: '12px' }}>
              <button onClick={handleAssign} style={{ backgroundColor: '#6c63ff', color: 'white', border: 'none', padding: '10px 24px', borderRadius: '8px', cursor: 'pointer', fontSize: '16px', flex: 1 }}>
                שייך
              </button>
              <button onClick={() => setShowForm(false)} style={{ backgroundColor: darkMode ? '#0f3460' : '#eee', color: darkMode ? '#eee' : '#333', border: 'none', padding: '10px 24px', borderRadius: '8px', cursor: 'pointer', fontSize: '16px', flex: 1 }}>
                ביטול
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

export default Calendar