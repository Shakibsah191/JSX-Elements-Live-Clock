import { useState, useEffect } from 'react'
import './App.css'

function App() {
  const [ShakibTime, setTime] = useState(new Date().toLocaleTimeString())

  useEffect(() => {
    const interval = setInterval(() => {
      setTime(new Date().toLocaleTimeString())
    }, 1000)
    return () => clearInterval(interval)
  }, [])

  const clockElement = (
    <div className="clock-card">
      <p className="clock-label">live clock</p>
      <h2 className="clock-time">{ShakibTime}</h2>
      <p className="clock-date">
        {new Date().toLocaleDateString('en-US', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}
      </p>
    </div>
  )

  const conceptsElement = (
    <div className="concepts-grid">
      <div className="concept-card">
        <span className="tag">useState</span>
        <p className="concept-name">ShakibTime</p>
        <p className="concept-desc">stores current time as running memory</p>
      </div>
      <div className="concept-card">
        <span className="tag">useEffect</span>
        <p className="concept-name">interval starter</p>
        <p className="concept-desc">starts setInterval once on mount</p>
      </div>
      <div className="concept-card">
        <span className="tag">JSX element</span>
        <p className="concept-name">const element</p>
        <p className="concept-desc">JSX stored in a variable</p>
      </div>
      <div className="concept-card">
        <span className="tag">cleanup</span>
        <p className="concept-name">clearInterval</p>
        <p className="concept-desc">stops timer when component unmounts</p>
      </div>
    </div>
  )

  return (
    <div className="wrapper">
      <span className="badge">React Practice</span>
      <h1 className="title">JSX Elements & Live Clock</h1>
      <p className="subtitle">Practicing JSX element variables, useState & useEffect</p>
      {clockElement}
      {conceptsElement}
      <p className="footer">updating every second via setInterval</p>
    </div>
  )
}

export default App