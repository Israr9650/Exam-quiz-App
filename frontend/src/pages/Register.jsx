
import React, { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import api from '../api'

export default function Register(){
  const [form, setForm] = useState({ name:'', email:'', password:'' })
  const [msg, setMsg] = useState('')
  const navigate = useNavigate()

  const submit = async (e) => {
    e.preventDefault()
    setMsg('')
    try {
      await api.post('/auth/register', form)
      setMsg('Registered! You can login now.')
      setTimeout(() => navigate('/login'), 800)
    } catch (err) {
      setMsg(err?.response?.data?.message || 'Error')
    }
  }

  return (
    <div style={{maxWidth:420, margin:'32px auto'}}>
      <h2>Create account</h2>
      <form onSubmit={submit} style={{display:'grid', gap:8}}>
        <input placeholder="Name" value={form.name} onChange={e=>setForm({...form, name:e.target.value})} required/>
        <input type="email" placeholder="Email" value={form.email} onChange={e=>setForm({...form, email:e.target.value})} required/>
        <input type="password" placeholder="Password" value={form.password} onChange={e=>setForm({...form, password:e.target.value})} required/>
        <button type="submit">Register</button>
      </form>
      {msg && <p>{msg}</p>}
      <p>Already have an account? <Link to="/login">Login</Link></p>
    </div>
  )
}
