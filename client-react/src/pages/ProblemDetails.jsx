
import { useEffect, useState } from 'react'
import { useParams, useNavigate } from 'react-router-dom'

const API_URL = (import.meta.env.VITE_API_URL || '').replace(/\/+$/, '')

function ProblemDetails() {
  const { id } = useParams()
  const navigate = useNavigate()

  const [problem, setProblem] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [language, setLanguage] = useState('java')
  const [code, setCode] = useState('')
  const [customInput, setCustomInput] = useState('')
  const [output, setOutput] = useState('Your output will appear here.')
  const [running, setRunning] = useState(false)

  const [testCases, setTestCases] = useState([
    { input: '', expected: '', actual: '', status: 'Pending' }
  ])

  const starterCode = {
    java: `public class Main {
    public static void main(String[] args) {
        System.out.println("Hello CodeQuest!");
    }
}`,
    python: 'print("Hello CodeQuest!")',
    cpp: `#include <iostream>
using namespace std;

int main() {
    cout << "Hello CodeQuest!";
    return 0;
}`
  }

  useEffect(() => {
    async function fetchProblem() {
      try {
        const response = await fetch(`${API_URL}/api/v1/problems/${id}`)

        if (!response.ok) throw new Error('Problem not found')

        const result = await response.json()
        setProblem(result.problem ?? result.data ?? result)
      } catch (err) {
        setError(err.message)
      } finally {
        setLoading(false)
      }
    }

    fetchProblem()
  }, [id])

  useEffect(() => {
    if (problem) setCode(starterCode[language])
  }, [problem])

  async function executeCode(stdin) {
    const response = await fetch(`${API_URL}/api/v1/compiler/run`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        sourceCode: code,
        language,
        stdin
      })
    })

    const result = await response.json()

    if (!response.ok || !result.success || result.pending) {
      throw new Error(result.message || 'Execution failed')
    }

    if (result.status !== 'Accepted') {
      throw new Error(result.error || result.status || 'Execution failed')
    }

    return result.output ?? ''
  }

  async function runCode() {
    try {
      setRunning(true)
      setOutput('Running your code...')

      const result = await executeCode(customInput)
      setOutput(result || 'Program executed successfully. No output.')
    } catch (err) {
      setOutput(`Error: ${err.message}`)
    } finally {
      setRunning(false)
    }
  }

  function updateTestCase(index, field, value) {
    setTestCases(old =>
      old.map((test, i) =>
        i === index ? { ...test, [field]: value, status: 'Pending' } : test
      )
    )
  }

  function addTestCase() {
    setTestCases(old => [
      ...old,
      { input: '', expected: '', actual: '', status: 'Pending' }
    ])
  }

  async function runAllTests() {
    if (!code.trim()) {
      setOutput('Please enter your code first.')
      return
    }

    if (testCases.some(test => !test.expected.trim())) {
      setOutput('Please enter expected output for every test case.')
      return
    }

    try {
      setRunning(true)
      setTestCases(old =>
        old.map(test => ({ ...test, actual: '', status: 'Running' }))
      )

      for (let i = 0; i < testCases.length; i++) {
        try {
          const actual = await executeCode(testCases[i].input)
          const expected = testCases[i].expected.trim()
          const passed = actual.trim() === expected

          setTestCases(old =>
            old.map((test, index) =>
              index === i
                ? {
                    ...test,
                    actual: actual.trim(),
                    status: passed ? 'Passed' : 'Failed'
                  }
                : test
            )
          )
        } catch (err) {
          setTestCases(old =>
            old.map((test, index) =>
              index === i
                ? { ...test, actual: err.message, status: 'Error' }
                : test
            )
          )
        }
      }
    } finally {
      setRunning(false)
    }
  }

  if (loading) return <p>Loading problem...</p>
  if (error) return <p className="error">{error}</p>
  if (!problem) return <p>Problem not found.</p>

  const difficulty = problem.difficulty || 'Easy'
  const passedCount = testCases.filter(t => t.status === 'Passed').length

  return (
    <div className="workspace">
      <header className="workspace-header">
        <h2>Code<span>Quest</span></h2>
        <button onClick={() => navigate('/')}>← All Problems</button>
      </header>

      <div className="workspace-grid">
        <section className="question-panel">
          <span className={`difficulty ${difficulty.toLowerCase()}`}>
            {difficulty}
          </span>

          <h1>{problem.title}</h1>
          <p className="topic-label">Topic: {problem.topic}</p>

          <h3>Description</h3>
          <p>{problem.description}</p>
        </section>

        <section className="editor-panel">
          <div className="editor-toolbar">
            <h3>Code Editor</h3>

            <select
              value={language}
              onChange={e => {
                setLanguage(e.target.value)
                setCode(starterCode[e.target.value])
              }}
              disabled={running}
            >
              <option value="java">Java</option>
              <option value="python">Python</option>
              <option value="cpp">C++</option>
            </select>
          </div>

          <textarea
            className="code-editor"
            value={code}
            onChange={e => setCode(e.target.value)}
            spellCheck="false"
            placeholder="Write your code here..."
          />

          <h3>Custom Input</h3>
          <textarea
            className="custom-input"
            value={customInput}
            onChange={e => setCustomInput(e.target.value)}
            placeholder="Enter input here..."
          />

          <button
            className="run-button"
            onClick={runCode}
            disabled={running || !code.trim()}
          >
            {running ? 'Running...' : 'Run Code'}
          </button>

          <h3>Output</h3>
          <pre className="output-panel">{output}</pre>

          <div className="test-heading">
            <h3>Test Cases</h3>
            <button onClick={addTestCase} disabled={running}>
              + Add Test
            </button>
          </div>

          {testCases.map((test, index) => (
            <div className="test-card" key={index}>
              <h4>Test Case {index + 1}</h4>

              <label>Input</label>
              <textarea
                value={test.input}
                onChange={e =>
                  updateTestCase(index, 'input', e.target.value)
                }
                placeholder="Enter test input..."
              />

              <label>Expected Output</label>
              <textarea
                value={test.expected}
                onChange={e =>
                  updateTestCase(index, 'expected', e.target.value)
                }
                placeholder="Enter expected output..."
              />

              <p className="actual-output">
                Actual Output: {test.actual || 'Not executed yet'}
              </p>

              <p className={
                test.status === 'Passed' ? 'test-passed' :
                test.status === 'Failed' || test.status === 'Error'
                  ? 'test-failed' : 'test-pending'
              }>
                Status: {test.status}
              </p>
            </div>
          ))}

          <button
            className="run-button"
            onClick={runAllTests}
            disabled={running || !code.trim()}
          >
            {running ? 'Testing...' : 'Run All Test Cases'}
          </button>

          <h3>
            Test Summary: {passedCount}/{testCases.length} Passed
          </h3>
        </section>
      </div>
    </div>
  )
}

export default ProblemDetails
