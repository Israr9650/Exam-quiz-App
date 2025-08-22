
import React, { useEffect, useMemo, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import api from '../api'
import QuestionCard from '../components/QuestionCard'

export default function Exam(){
  const [questions, setQuestions] = useState([])
  const [answers, setAnswers] = useState({}) // {questionId: selectedIndex}
  const [idx, setIdx] = useState(0)
  const [secondsLeft, setSecondsLeft] = useState(1800)
  const [loading, setLoading] = useState(true)
  const navigate = useNavigate()

  useEffect(() => {
    const fetchQ = async () => {
      try {
        const { data } = await api.get('/exam/start')
        setQuestions(data.questions)
        setSecondsLeft(data.durationSec || 1800)
      } catch (err) {
        console.error(err)
      } finally {
        setLoading(false)
      }
    }
    fetchQ()
  }, [])

  // Timer
  useEffect(() => {
    if (loading) return
    if (secondsLeft <= 0) {
      handleSubmit(true)
      return
    }
    const t = setInterval(() => setSecondsLeft(s => s - 1), 1000)
    return () => clearInterval(t)
  }, [loading, secondsLeft])

  const current = questions[idx]
  const formattedTime = useMemo(() => {
    const m = Math.floor(secondsLeft / 60)
    const s = secondsLeft % 60
    return `${m.toString().padStart(2,'0')}:${s.toString().padStart(2,'0')}`
  }, [secondsLeft])

  const onSelect = (i) => {
    if (!current) return
    setAnswers(prev => ({ ...prev, [current._id]: i }))
  }

  const next = () => setIdx(i => Math.min(i + 1, questions.length - 1))
  const prev = () => setIdx(i => Math.max(i - 1, 0))

  const handleSubmit = async (auto=false) => {
    try {
      const payload = {
        answers: Object.entries(answers).map(([questionId, selectedIndex]) => ({ questionId, selectedIndex }))
      }
      const { data } = await api.post('/exam/submit', payload)
      navigate('/result', { state: { score: data.score, total: data.total, auto } })
    } catch (err) {
      console.error(err)
      alert('Submit failed')
    }
  }

  if (loading) return <p style={{padding:16}}>Loading...</p>

  return (
    <div style={{maxWidth:720, margin:'16px auto', display:'grid', gap:12}}>
      <div style={{display:'flex', justifyContent:'space-between', alignItems:'center'}}>
        <h2>Exam</h2>
        <div><strong>Time Left:</strong> {formattedTime}</div>
      </div>

      {current && (
        <QuestionCard
          q={current}
          selectedIndex={answers[current._id] ?? -1}
          onSelect={onSelect}
        />
      )}

      <div style={{display:'flex', gap:8, justifyContent:'space-between'}}>
        <button onClick={prev} disabled={idx===0}>Previous</button>
        <div>Question {idx+1} / {questions.length}</div>
        <button onClick={next} disabled={idx===questions.length-1}>Next</button>
      </div>

      <div style={{display:'grid', gap:8}}>
        <button onClick={()=>handleSubmit(false)}>Submit Exam</button>
      </div>
    </div>
  )
}
