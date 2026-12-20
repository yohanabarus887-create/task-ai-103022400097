import { useCallback, useEffect, useState } from 'react'
import { request } from './api.js'
import AuthForm from './AuthForm.jsx'
import TaskForm from './TaskForm.jsx'
import TaskList from './TaskList.jsx'

function readSession() {
  try {
    const token = localStorage.getItem('token')
    const user = JSON.parse(localStorage.getItem('user') ?? 'null')
    return token && user ? { token, user } : null
  } catch {
    return null
  }
}

export default function App() {
  const [session, setSession] = useState(readSession)
  const [tasks, setTasks] = useState([])
  const [error, setError] = useState('')

  const logout = useCallback(() => {
    localStorage.removeItem('token')
    localStorage.removeItem('user')
    setSession(null)
    setTasks([])
  }, [])

  const handleError = useCallback(
    (err) => {
      if (err.status === 401) {
        logout()
        return
      }
      setError(err.message)
    },
    [logout],
  )

  useEffect(() => {
    if (!session) return
    request('/tasks', { token: session.token }).then(setTasks).catch(handleError)
  }, [session, handleError])

  function handleLogin({ access_token, user }) {
    localStorage.setItem('token', access_token)
    localStorage.setItem('user', JSON.stringify(user))
    setError('')
    setSession({ token: access_token, user })
  }

  async function addTask(task) {
    const created = await request('/tasks', { method: 'POST', body: task, token: session.token })
    setTasks((prev) => [...prev, created])
  }

  async function removeTask(id) {
    try {
      await request(`/tasks/${id}`, { method: 'DELETE', token: session.token })
      setTasks((prev) => prev.filter((t) => t.id !== id))
    } catch (err) {
      handleError(err)
    }
  }

  if (!session) {
    return (
      <main className="auth-page">
        <AuthForm onLogin={handleLogin} />
      </main>
    )
  }

  return (
    <div className="app">
      <header className="topbar">
        <h1>Task AI</h1>
        <div className="topbar-user">
          <span>
            Masuk sebagai <strong>{session.user.username}</strong>
          </span>
          <button type="button" className="btn-ghost" onClick={logout}>
            Keluar
          </button>
        </div>
      </header>

      <main className="layout">
        <section className="panel">
          <h2>Tambah task</h2>
          <TaskForm onSubmit={addTask} onAuthError={handleError} />
        </section>

        <section className="panel">
          <h2>
            Daftar task <span className="count">{tasks.length}</span>
          </h2>
          {error && <p className="alert">{error}</p>}
          <TaskList tasks={tasks} onRemove={removeTask} />
        </section>
      </main>
    </div>
  )
}
