
import Login from './pages/Login'
import Register from './pages/Register'
import { Link } from 'react-router-dom'
import { useEffect, useState } from 'react'
import { BrowserRouter, Routes, Route, useNavigate } from 'react-router-dom'
import ProblemDetails from './pages/ProblemDetails'
import './App.css'

const API_URL = (import.meta.env.VITE_API_URL || '').replace(/\/+$/, '')

function Home() {
  const [user, setUser] = useState(
    JSON.parse(localStorage.getItem('user') || 'null')
  )

  const [problems, setProblems] = useState([])
  const [search, setSearch] = useState('')
  const [filter, setFilter] = useState('All')
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  const navigate = useNavigate()

  useEffect(() => {
    async function fetchProblems() {
      try {
        if (!API_URL) {
          throw new Error('API URL is not configured')
        }

        const response = await fetch(`${API_URL}/api/v1/problems`)

        if (!response.ok) {
          throw new Error('Could not load problems')
        }

        const result = await response.json()
        const list = result.problems ?? result.data ?? result.results

        if (!Array.isArray(list)) {
          throw new Error('Unexpected API response')
        }

        setProblems(list)
      } catch (err) {
        setError(err.message)
      } finally {
        setLoading(false)
      }
    }

    fetchProblems()
  }, [])

  const filteredProblems = problems.filter(problem => {
    const matchesSearch = problem.title
      .toLowerCase()
      .includes(search.toLowerCase())

    const matchesFilter =
      filter === 'All' || problem.difficulty === filter

    return matchesSearch && matchesFilter
  })

  return (
    <div className="app">
      <nav className="navbar">
        <h2>Code<span>Quest</span></h2>

        <div className="nav-links">
          <Link to="/">Problems</Link>

          {user ? (
            <>
              <span className="welcome-user">
                Welcome, {user.username}!
              </span>

              <button
                className="logout-button"
                onClick={() => {
                  localStorage.removeItem('token')
                  localStorage.removeItem('user')
                  setUser(null)
                  navigate('/')
                }}
              >
                Logout
              </button>
            </>
          ) : (
            <>
              <Link to="/login">Login</Link>
              <Link to="/register">Register</Link>
            </>
          )}
        </div>
      </nav>

      <main className="container">
        <section className="hero">
          <p className="eyebrow">
            YOUR CODING JOURNEY STARTS HERE
          </p>

          <h1>
            Level Up Your <span>Coding Skills.</span>
          </h1>

          <p>
            Practice coding problems, improve your logic and prepare for your next challenge.
          </p>
        </section>

        <section className="problem-section">
          <h2>Explore Problems</h2>

          <p className="problem-count">
            Total Problems: {problems.length}
          </p>

          <input
            className="search"
            placeholder="Search coding problems..."
            value={search}
            onChange={e => setSearch(e.target.value)}
          />

          <div className="filters">
            {['All', 'Easy', 'Medium', 'Hard'].map(level => (
              <button
                key={level}
                className={filter === level ? 'active' : ''}
                onClick={() => setFilter(level)}
              >
                {level}
              </button>
            ))}
          </div>

          {loading && <p>Loading problems...</p>}

          {error && <p className="error">{error}</p>}

          {!loading && !error && (
            <div className="problem-list">
              {filteredProblems.length ? (
                filteredProblems.map(problem => (
                  <div
                    className="problem-card clickable"
                    key={problem._id}
                    onClick={() =>
                      navigate(`/problems/${problem._id}`)
                    }
                  >
                    <div>
                      <h3>{problem.title}</h3>
                      <p>{problem.topic}</p>
                    </div>

                    <span
                      className={`difficulty ${problem.difficulty.toLowerCase()}`}
                    >
                      {problem.difficulty}
                    </span>
                  </div>
                ))
              ) : (
                <p className="empty">No problems found.</p>
              )}
            </div>
          )}
        </section>
      </main>
    </div>
  )
}

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/problems/:id" element={<ProblemDetails />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
      </Routes>
    </BrowserRouter>
  )
}

export default App
