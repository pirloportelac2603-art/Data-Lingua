import React, { useState } from 'react'
import logo from '../assets/logo.png'
import { useNavigate, useLocation } from 'react-router-dom'
import './navbar.css'

export const Navbar = () => {
    const navigate = useNavigate()
    const location = useLocation()
    const [menuOpen, setMenuOpen] = useState(false)

    const isActive = (path) => location.pathname === path

    const handleNavigate = (path) => {
        navigate(path)
        setMenuOpen(false)
    }

    return (
        <div className="nav">
            <img className="logo" src={logo} alt="logo" />
            <button
                className={`btn-hamburguer ${menuOpen ? 'active' : ''}`}
                onClick={() => setMenuOpen(!menuOpen)}
                aria-label="Toggle menu"
            >
                <span></span>
                <span></span>
                <span></span>
            </button>
            <ul className={`menu ${menuOpen ? 'open' : ''}`}>
                <li><button className={`btn ${isActive('/') ? 'active' : ''}`} onClick={() => handleNavigate('/')}>HOME</button></li>
                <li><button className={`btn ${isActive('/databases') ? 'active' : ''}`} onClick={() => handleNavigate('/databases')}>DATABASE LAB</button></li>
                <li><button className={`btn ${isActive('/compare') ? 'active' : ''}`} onClick={() => handleNavigate('/compare')}>GRAMMAR ZONE</button></li>
                <li><button className={`btn ${isActive('/game') ? 'active' : ''}`} onClick={() => handleNavigate('/game')}>PLAYGROUND </button></li>
            </ul>
        </div>
    )
}
