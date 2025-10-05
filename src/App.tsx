import React, { useState } from 'react'
import { Routes, Route, Link } from 'react-router-dom'
import { censor } from './utils/censor'
import Management from './pages/Management'
import Players from './pages/Players'
import Fanzone from './pages/Fanzone'
import Schedule from './pages/Schedule'
import logoUrl from './assets/logo.svg'

type Post = {
  id: number
  author: string
  content: string
}

export default function App() {
  const [isAdmin, setIsAdmin] = useState(false)
  const [posts, setPosts] = useState<Post[]>([
    { id: 1, author: 'Alice', content: censor('Welcome to the club!') },
    { id: 2, author: 'Bob', content: censor('Great to be here.') },
  ])
  const [author, setAuthor] = useState('')
  const [body, setBody] = useState('')
  const [editingId, setEditingId] = useState<number | null>(null)
  const [editingBody, setEditingBody] = useState('')

  function addPost(e: React.FormEvent) {
    e.preventDefault()
    if (!author.trim() || !body.trim()) return
    const next: Post = {
      id: Date.now(),
      author: author.trim(),
      content: censor(body.trim()),
    }
    setPosts((p) => [next, ...p])
    setAuthor('')
    setBody('')
  }

  function startEdit(p: Post) {
    // Only admin may edit
    if (!isAdmin) return
    setEditingId(p.id)
    setEditingBody(p.content)
  }

  function saveEdit(e: React.FormEvent) {
    e.preventDefault()
    if (editingId == null) return
    setPosts((list) =>
      list.map((p) => (p.id === editingId ? { ...p, content: censor(editingBody) } : p))
    )
    setEditingId(null)
    setEditingBody('')
  }

  return (
    <div className="app">
      <header style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <div>
          <h1 style={{ margin: 0 }}>Rangers Handball Club</h1>
          <nav style={{ marginTop: 8 }}>
            <Link to="/">Home</Link> | <Link to="/players">Players</Link> | <Link to="/fanzone">Fanzone</Link> | <Link to="/schedule">Schedule</Link> |{' '}
            <Link to="/management">Management</Link>
          </nav>
        </div>
        <div>
          <label style={{ marginRight: 8 }}>
            <input type="checkbox" checked={isAdmin} onChange={(e) => setIsAdmin(e.target.checked)} /> Admin mode
          </label>
        </div>
      </header>

      <main style={{ marginTop: 16 }}>
        <Routes>
          <Route
            path="/"
            element={
              <section>
                <div style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
                  <img src={logoUrl} alt="Rangers logo" style={{ width: 96, height: 96 }} />
                  <div>
                    <h2>Welcome to Rangers Handball Club</h2>
                    <p>Official club space for players, management and fans.</p>
                  </div>
                </div>

                <hr style={{ margin: '18px 0' }} />

                <form onSubmit={addPost}>
                  <div style={{ marginBottom: 8 }}>
                    <input value={author} onChange={(e) => setAuthor(e.target.value)} placeholder="Your name" />
                  </div>
                  <div style={{ marginBottom: 8 }}>
                    <textarea value={body} onChange={(e) => setBody(e.target.value)} placeholder="Write a post" rows={3} />
                  </div>
                  <button type="submit">Post</button>
                </form>

                <div style={{ marginTop: 24 }}>
                  {posts.length === 0 && <p>No posts yet.</p>}
                  <ul style={{ listStyle: 'none', padding: 0 }}>
                    {posts.map((p) => (
                      <li key={p.id} style={{ padding: '12px 0', borderBottom: '1px solid #eee' }}>
                        <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                          <strong>{p.author}</strong>
                          <div>
                            {isAdmin ? (
                              <button onClick={() => startEdit(p)} style={{ marginRight: 8 }}>
                                Edit
                              </button>
                            ) : (
                              <button disabled title="Only admins can edit">
                                Edit
                              </button>
                            )}
                          </div>
                        </div>
                        <p style={{ whiteSpace: 'pre-wrap' }}>{p.content}</p>
                      </li>
                    ))}
                  </ul>
                </div>
              </section>
            }
          />
          <Route path="/players" element={<Players />} />
          <Route path="/fanzone" element={<Fanzone />} />
          <Route path="/schedule" element={<Schedule />} />
          <Route path="/management" element={<Management />} />
        </Routes>
      </main>

      {editingId != null && (
        <aside style={{ position: 'fixed', right: 20, top: 80, background: '#fff', padding: 12, boxShadow: '0 4px 12px rgba(0,0,0,0.08)' }}>
          <h3>Edit post (admin only)</h3>
          <form onSubmit={saveEdit}>
            <div>
              <textarea value={editingBody} onChange={(e) => setEditingBody(e.target.value)} rows={4} />
            </div>
            <div style={{ marginTop: 8 }}>
              <button type="submit">Save</button>{' '}
              <button type="button" onClick={() => setEditingId(null)}>
                Cancel
              </button>
            </div>
          </form>
        </aside>
      )}
    </div>
  )
}
