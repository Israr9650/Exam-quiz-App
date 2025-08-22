
import React from 'react'
import { useLocation, Link } from 'react-router-dom'

export default function Result(){
  const { state } = useLocation() || {}
  const score = state?.score ?? 0
  const total = state?.total ?? 0
  const auto = state?.auto

  return (
    <div style={{maxWidth:520, margin:'32px auto', textAlign:'center'}}>
      <h2>Result</h2>
      {auto && <p>(Auto-submitted due to timer)</p>}
      <p style={{fontSize:24}}><strong>{score}</strong> / {total}</p>
      <Link to="/exam">Retake</Link>
    </div>
  )
}
