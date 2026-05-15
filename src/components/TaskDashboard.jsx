import { useState } from 'react'
import styles from './TaskDashboard.module.css'

const INITIAL_TASKS = {
  todo: [
    { id: 1, tag: 'invoice', icon: '📄', label: 'Invoice', title: 'Process Nov invoices', desc: '37 invoices pending reconciliation from suppliers', time: 'Due today', ai: true },
    { id: 2, tag: 'hr', icon: '👤', label: 'HR', title: 'Onboard Sarah K.', desc: 'Send welcome pack, create accounts, schedule intro calls', time: 'Tomorrow', ai: true },
    { id: 3, tag: 'report', icon: '📊', label: 'Report', title: 'Weekly ops summary', desc: 'Compile metrics from Shopify, Zendesk, QuickBooks', time: 'Friday', ai: false },
  ],
  inprogress: [
    { id: 4, tag: 'invoice', icon: '📄', label: 'Invoice', title: 'Reconcile Oct payments', desc: 'Agent is matching 124 transactions automatically', time: 'Running...', ai: true },
    { id: 5, tag: 'hr', icon: '👤', label: 'HR', title: 'Benefits renewal emails', desc: 'Drafting 14 personalized benefit renewal reminders', time: 'In progress', ai: true },
  ],
  done: [
    { id: 6, tag: 'report', icon: '📊', label: 'Report', title: 'Q3 expense report', desc: 'Compiled and sent to finance team', time: 'Done · 2h ago', ai: false },
    { id: 7, tag: 'hr', icon: '👤', label: 'HR', title: 'Onboarded James T.', desc: 'All accounts created, welcome email sent', time: 'Done · 4h ago', ai: true },
    { id: 8, tag: 'invoice', icon: '📄', label: 'Invoice', title: 'Process Sep invoices', desc: '23 invoices reconciled and filed', time: 'Done · Yesterday', ai: false },
  ]
}

const NEW_TASKS = [
  { tag: 'invoice', icon: '📄', label: 'Invoice', title: 'Process vendor invoices', desc: '12 new invoices from suppliers need reconciliation', time: 'Just added', ai: true },
  { tag: 'hr', icon: '👤', label: 'HR', title: 'Update employee records', desc: 'Sync new hires from payroll to HR system', time: 'Just added', ai: true },
  { tag: 'report', icon: '📊', label: 'Report', title: 'Monthly sales report', desc: 'Pull data from Shopify and compile executive summary', time: 'Just added', ai: false },
  { tag: 'invoice', icon: '📄', label: 'Invoice', title: 'Chase overdue payments', desc: '4 client invoices past 30-day payment terms', time: 'Just added', ai: true },
]

export default function TaskDashboard() {
  const [tasks, setTasks] = useState(INITIAL_TASKS)
  const [dragging, setDragging] = useState(null)
  const [nextId, setNextId] = useState(100)

  const totalDone = tasks.done.length + 44

  function onDragStart(e, id, col) {
    setDragging({ id, col })
    e.dataTransfer.effectAllowed = 'move'
  }

  function onDrop(e, targetCol) {
    e.preventDefault()
    if (!dragging || dragging.col === targetCol) { setDragging(null); return }
    const task = tasks[dragging.col].find(t => t.id === dragging.id)
    setTasks(prev => ({
      ...prev,
      [dragging.col]: prev[dragging.col].filter(t => t.id !== dragging.id),
      [targetCol]: [...prev[targetCol], task],
    }))
    setDragging(null)
  }

  function addTask() {
    const t = NEW_TASKS[Math.floor(Math.random() * NEW_TASKS.length)]
    setTasks(prev => ({ ...prev, todo: [{ ...t, id: nextId }, ...prev.todo] }))
    setNextId(n => n + 1)
  }

  const tagClass = { invoice: styles.tagInvoice, hr: styles.tagHr, report: styles.tagReport }

  return (
    <div className={styles.dashboard}>
      <div className={styles.header}>
        <div>
          <h4>Ops Command Center</h4>
          <p>AgentPlace is handling {tasks.inprogress.length} tasks right now</p>
        </div>
        <button className={styles.addBtn} onClick={addTask}>+ New task</button>
      </div>

      <div className={styles.stats}>
        {[
          { val: totalDone, label: 'Tasks completed today', chg: '↑ 12 from yesterday' },
          { val: tasks.inprogress.length, label: 'In progress', chg: '↑ Agent handling' },
          { val: '94%', label: 'Auto-resolution rate', chg: '↑ 3% this week' },
          { val: '1.8h', label: 'Avg time saved / task', chg: '↑ vs manual work' },
        ].map(s => (
          <div key={s.label} className={styles.statBox}>
            <div className={styles.statVal}>{s.val}</div>
            <div className={styles.statLabel}>{s.label}</div>
            <div className={styles.statChg}>{s.chg}</div>
          </div>
        ))}
      </div>

      <div className={styles.cols}>
        {[
          { key: 'todo', label: 'To do' },
          { key: 'inprogress', label: 'In progress' },
          { key: 'done', label: 'Done' },
        ].map(col => (
          <div
            key={col.key}
            className={styles.col}
            onDragOver={e => e.preventDefault()}
            onDrop={e => onDrop(e, col.key)}
          >
            <div className={styles.colHeader}>
              <span className={styles.colTitle}>{col.label}</span>
              <span className={styles.colCount}>{tasks[col.key].length}</span>
            </div>
            {tasks[col.key].map(task => (
              <div
                key={task.id}
                className={`${styles.taskCard} ${col.key === 'done' ? styles.done : ''} ${dragging?.id === task.id ? styles.dragging : ''}`}
                draggable
                onDragStart={e => onDragStart(e, task.id, col.key)}
                onDragEnd={() => setDragging(null)}
              >
                <span className={`${styles.tag} ${tagClass[task.tag]}`}>{task.icon} {task.label}</span>
                {task.ai && <span className={styles.aiBadge}>AI</span>}
                <h5 className={styles.taskTitle}>{task.title}</h5>
                <p className={styles.taskDesc}>{task.desc}</p>
                <div className={styles.taskMeta}>
                  <div className={styles.assign}>A</div>
                  <span className={styles.time}>{task.time}</span>
                </div>
              </div>
            ))}
            <button className={styles.addTaskBtn} onClick={addTask}>+ Add task</button>
          </div>
        ))}
      </div>
    </div>
  )
}
