
import React from 'react'

export default function QuestionCard({ q, selectedIndex, onSelect }){
  return (
    <div style={{border:'1px solid #ddd', padding:16, borderRadius:8}}>
      <p><strong>Q.</strong> {q.question}</p>
      <div style={{display:'grid', gap:8, marginTop:8}}>
        {q.options.map((opt, idx) => (
          <label key={idx} style={{display:'flex', alignItems:'center', gap:8}}>
            <input
              type="radio"
              name={`q_${q._id}`}
              checked={selectedIndex === idx}
              onChange={()=>onSelect(idx)}
            />
            <span>{opt}</span>
          </label>
        ))}
      </div>
    </div>
  )
}
