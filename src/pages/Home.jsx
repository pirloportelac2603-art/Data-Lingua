import React from 'react'
import home from '../assets/hom.jpeg'
import { useNavigate, Link } from 'react-router-dom'
import './styles.css'

export default function Home() {
  const navigate = useNavigate()
  return (
    <>
      <div className="hero">
        <div className='text-hero'>
          <h1>DATA LINGUA</h1>
          <p>Your portal for mastering database fundamentals and <br /> comparative grammar in English</p>
          <br />
          <Link to="/databases" className='btn-j' style={{ textDecoration: 'none', display: 'inline-block' }}>Start Journey</Link>
        </div>
        <img className="image-hero" src={home} alt="" />
      </div>

      <div className="hero-2">
        <div className='card'>
          <Link to="/databases" style={{ textDecoration: 'none' }}>
            <h2>Databases</h2>
            <p>Analyze and compare MySQL and PostgreSQL in depth: from their performance and ease of use to their data integrity and extensibility for complex projects.</p>
          </Link>
        </div>

        <div className='card'>
          <Link to="/compare" style={{ textDecoration: 'none' }}>
            <h2>Grammar Zone</h2>
            <p>Master comparatives and superlatives using technology as context. Learn grammatical structures while comparing languages and systems, facilitating the retention of rules and technical vocabulary.</p>
          </Link>
        </div>

        <div className='card'>
          <Link to="/game" style={{ textDecoration: 'none' }}>
            <h2>Playgrounds</h2>
            <p>Test your knowledge in our interactive environment. Solve SQL code challenges and grammatical puzzles in real-time. Learning is more effective when you have fun experimenting!</p>
          </Link>
        </div>
      </div>
    </>
  )
}
