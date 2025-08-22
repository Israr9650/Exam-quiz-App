
import React from 'react'
import { BrowserRouter, Routes, Route, Navigate, useNavigate, useLocation } from 'react-router-dom'
import Register from './pages/Register'
import Login from './pages/Login'
import Exam from './pages/Exam'
import Result from './pages/Result'
import Navbar from './components/Navbar'

const RequireAuth = ({ children }) => {
  const token = localStorage.getItem('token')
  const location = useLocation()
  if (!token) return <Navigate to="/login" state={{ from: location }} replace />
  return children
}

export default function App(){
  return (
    <BrowserRouter>
      <Navbar />
      <Routes>
        <Route path="/" element={<Navigate to="/login" replace />} />
        <Route path="/register" element={<Register />} />
        <Route path="/login" element={<Login />} />
        <Route path="/exam" element={<RequireAuth><Exam /></RequireAuth>} />
        <Route path="/result" element={<RequireAuth><Result /></RequireAuth>} />
      </Routes>
    </BrowserRouter>
  )
}
