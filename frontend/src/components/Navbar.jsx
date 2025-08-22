
import React from 'react'
import { Link, useNavigate } from 'react-router-dom'

export default function Navbar(){
  const navigate = useNavigate()
  const token = localStorage.getItem('token')

  const logout = () => {
    localStorage.removeItem('token')
    navigate('/login')
  }

  return (
    <nav style={{display:'flex',gap:16, padding:12, borderBottom:'1px solid #eee'}}>
      <strong>Exam App</strong>
      <Link to="/login">Login</Link>
      <Link to="/register">Register</Link>
      <Link to="/exam">Exam</Link>
      {token && <button onClick={logout} style={{marginLeft:'auto'}}>Logout</button>}
    </nav>
  )
}
