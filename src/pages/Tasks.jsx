import { useState, useEffect } from 'react'
import { initialTasks } from '../data/tasks'

function Tasks({ darkMode }) {
    const [tasks, setTasks] = useState(() => {
        const saved = localStorage.getItem('focusflow-tasks')
        return saved ? JSON.parse(saved) : initialTasks
      })
      useEffect(() => {
    localStorage.setItem('focusflow-tasks', JSON.stringify(tasks))
  }, [tasks])
  const [showForm, setShowForm] = useState(false)
  const [filter, setFilter] = useState({ status: 'all', priority: 'all' })
  const [editingTask, setEditingTask] = useState(null)
  const [newTask, setNewTask] = useState({
    title: '',
    description: '',
    priority: 'medium',
    status: 'todo',
    estimatedTime: '',
  })

  const filteredTasks = tasks.filter(t => {
    if (filter.status !== 'all' && t.status !== filter.status) return false
    if (filter.priority !== 'all' && t.priority !== filter.priority) return false
    return true
  })

  function handleAdd() {
    if (!newTask.title) return
    const task = {
      ...newTask,
      id: Date.now(),
      actualTime: 0,
      estimatedTime: Number(newTask.estimatedTime),
    }
    setTasks([...tasks, task])
    setNewTask({ title: '', description: '', priority: 'medium', status: 'todo', estimatedTime: '' })
    setShowForm(false)
  }

  function handleDelete(id) {
    setTasks(tasks.filter(t => t.id !== id))
  }

  function handleStatusChange(id, newStatus) {
    setTasks(tasks.map(t => t.id === id ? { ...t, status: newStatus } : t))
  }

  function handleEdit(task) {
    setEditingTask({ ...task })
  }

  function handleSaveEdit() {
    setTasks(tasks.map(t => t.id === editingTask.id ? editingTask : t))
    setEditingTask(null)
  }

  return (
    <div className="page" style={{ color: darkMode ? '#eee' : '#333' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '24px' }}>
        <h1>משימות</h1>
        <button onClick={() => setShowForm(!showForm)} style={{ backgroundColor: '#6c63ff', color: 'white', border: 'none', padding: '10px 20px', borderRadius: '8px', cursor: 'pointer', fontSize: '16px' }}>
          + משימה חדשה
        </button>
      </div>

      <div style={{ display: 'flex', gap: '12px', marginBottom: '24px', flexWrap: 'wrap' }}>
        <select value={filter.status} onChange={e => setFilter({ ...filter, status: e.target.value })}
          style={{ padding: '8px 12px', borderRadius: '8px', border: '1px solid #ddd', fontSize: '15px' }}>
          <option value="all">כל הסטטוסים</option>
          <option value="todo">לביצוע</option>
          <option value="in-progress">בתהליך</option>
          <option value="done">הושלם</option>
        </select>
        <select value={filter.priority} onChange={e => setFilter({ ...filter, priority: e.target.value })}
          style={{ padding: '8px 12px', borderRadius: '8px', border: '1px solid #ddd', fontSize: '15px' }}>
          <option value="all">כל העדיפויות</option>
          <option value="high">גבוהה</option>
          <option value="medium">בינונית</option>
          <option value="low">נמוכה</option>
        </select>
      </div>

      {showForm && (
        <div style={{ backgroundColor: 'white', padding: '24px', borderRadius: '12px', marginBottom: '24px', boxShadow: '0 2px 8px rgba(0,0,0,0.1)' }}>
          <h2 style={{ marginBottom: '16px' }}>משימה חדשה</h2>
          <input placeholder="כותרת" value={newTask.title} onChange={e => setNewTask({ ...newTask, title: e.target.value })}
            style={{ width: '100%', padding: '10px', marginBottom: '12px', borderRadius: '8px', border: '1px solid #ddd', fontSize: '16px' }} />
          <input placeholder="תיאור" value={newTask.description} onChange={e => setNewTask({ ...newTask, description: e.target.value })}
            style={{ width: '100%', padding: '10px', marginBottom: '12px', borderRadius: '8px', border: '1px solid #ddd', fontSize: '16px' }} />
          <input placeholder="זמן משוער (דקות)" type="number" value={newTask.estimatedTime} onChange={e => setNewTask({ ...newTask, estimatedTime: e.target.value })}
            style={{ width: '100%', padding: '10px', marginBottom: '12px', borderRadius: '8px', border: '1px solid #ddd', fontSize: '16px' }} />
          <select value={newTask.priority} onChange={e => setNewTask({ ...newTask, priority: e.target.value })}
            style={{ width: '100%', padding: '10px', marginBottom: '16px', borderRadius: '8px', border: '1px solid #ddd', fontSize: '16px' }}>
            <option value="high">עדיפות גבוהה</option>
            <option value="medium">עדיפות בינונית</option>
            <option value="low">עדיפות נמוכה</option>
          </select>
          <button onClick={handleAdd} style={{ backgroundColor: '#6c63ff', color: 'white', border: 'none', padding: '10px 24px', borderRadius: '8px', cursor: 'pointer', fontSize: '16px' }}>
            הוסף משימה
          </button>
        </div>
      )}

      <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
        {filteredTasks.map(task => (
            <div key={task.id} style={{ backgroundColor: darkMode ? '#16213e' : 'white', padding: '20px', borderRadius: '12px', boxShadow: '0 2px 8px rgba(0,0,0,0.1)', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <div>
              <h3 style={{ marginBottom: '4px' }}>{task.title}</h3>
              <p style={{ color: '#666', fontSize: '14px', marginBottom: '8px' }}>{task.description}</p>
              <span style={{ backgroundColor: task.priority === 'high' ? '#ffe0e0' : task.priority === 'medium' ? '#fff3cd' : '#e0f0e0', color: task.priority === 'high' ? '#c00' : task.priority === 'medium' ? '#856404' : '#2d6a2d', padding: '4px 10px', borderRadius: '20px', fontSize: '13px', marginRight: '8px' }}>
                {task.priority === 'high' ? 'גבוהה' : task.priority === 'medium' ? 'בינונית' : 'נמוכה'}
              </span>
              <span style={{ fontSize: '13px', color: '#888' }}>⏱ {task.estimatedTime} דקות</span>
            </div>
            <div style={{ display: 'flex', gap: '8px', alignItems: 'center' }}>
              <select value={task.status} onChange={e => handleStatusChange(task.id, e.target.value)}
                style={{ padding: '6px 10px', borderRadius: '8px', border: '1px solid #ddd', fontSize: '14px' }}>
                <option value="todo">לביצוע</option>
                <option value="in-progress">בתהליך</option>
                <option value="done">הושלם</option>
              </select>
              <button onClick={() => handleEdit(task)} style={{ backgroundColor: '#ffd93d', color: '#333', border: 'none', padding: '6px 12px', borderRadius: '8px', cursor: 'pointer', fontSize: '14px' }}>
                ערוך
              </button>
              <button onClick={() => handleDelete(task.id)} style={{ backgroundColor: '#ff4d4d', color: 'white', border: 'none', padding: '6px 12px', borderRadius: '8px', cursor: 'pointer', fontSize: '14px' }}>
                מחק
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* פופאפ עריכה */}
      {editingTask && (
        <div style={{ position: 'fixed', top: 0, left: 0, right: 0, bottom: 0, backgroundColor: 'rgba(0,0,0,0.4)', display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 100 }}>
          <div style={{ backgroundColor: 'white', padding: '32px', borderRadius: '16px', width: '400px' }}>
            <h2 style={{ marginBottom: '16px' }}>עריכת משימה</h2>
            <input value={editingTask.title} onChange={e => setEditingTask({ ...editingTask, title: e.target.value })}
              style={{ width: '100%', padding: '10px', marginBottom: '12px', borderRadius: '8px', border: '1px solid #ddd', fontSize: '16px' }} />
            <input value={editingTask.description} onChange={e => setEditingTask({ ...editingTask, description: e.target.value })}
              style={{ width: '100%', padding: '10px', marginBottom: '12px', borderRadius: '8px', border: '1px solid #ddd', fontSize: '16px' }} />
            <input type="number" value={editingTask.estimatedTime} onChange={e => setEditingTask({ ...editingTask, estimatedTime: Number(e.target.value) })}
              style={{ width: '100%', padding: '10px', marginBottom: '12px', borderRadius: '8px', border: '1px solid #ddd', fontSize: '16px' }} />
            <select value={editingTask.priority} onChange={e => setEditingTask({ ...editingTask, priority: e.target.value })}
              style={{ width: '100%', padding: '10px', marginBottom: '16px', borderRadius: '8px', border: '1px solid #ddd', fontSize: '16px' }}>
              <option value="high">עדיפות גבוהה</option>
              <option value="medium">עדיפות בינונית</option>
              <option value="low">עדיפות נמוכה</option>
            </select>
            <div style={{ display: 'flex', gap: '12px' }}>
              <button onClick={handleSaveEdit} style={{ backgroundColor: '#6c63ff', color: 'white', border: 'none', padding: '10px 24px', borderRadius: '8px', cursor: 'pointer', fontSize: '16px', flex: 1 }}>
                שמור
              </button>
              <button onClick={() => setEditingTask(null)} style={{ backgroundColor: '#eee', border: 'none', padding: '10px 24px', borderRadius: '8px', cursor: 'pointer', fontSize: '16px', flex: 1 }}>
                ביטול
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

export default Tasks