
import React, { useState } from 'react'
import { Link, useNavigate, useLocation } from 'react-router-dom'
import api from '../api'

export default function Login(){
  const [form, setForm] = useState({ email:'', password:'' })
  const [msg, setMsg] = useState('')
  const navigate = useNavigate()
  const location = useLocation()

  const submit = async (e) => {
    e.preventDefault()
    setMsg('')
    try {
      const { data } = await api.post('/auth/login', form)
      localStorage.setItem('token', data.token)
      navigate(location.state?.from?.pathname || '/exam', { replace: true })
    } catch (err) {
      setMsg(err?.response?.data?.message || 'Error')
    }
  }

  return (
    <div style={{maxWidth:420, margin:'32px auto'}}>
      <h2>Login</h2>
      <form onSubmit={submit} style={{display:'grid', gap:8}}>
        <input type="email" placeholder="Email" value={form.email} onChange={e=>setForm({...form, email:e.target.value})} required/>
        <input type="password" placeholder="Password" value={form.password} onChange={e=>setForm({...form, password:e.target.value})} required/>
        <button type="submit">Login</button>
      </form>
      {msg && <p>{msg}</p>}
      <p>New here? <Link to="/register">Create account</Link></p>
    </div>
  )
}
