'use client'

import { useState, useEffect } from 'react'
import ReminderForm from './components/ReminderForm'
import ReminderList from './components/ReminderList'

interface Reminder {
  id: number
  email: string
  message: string
  send_at: string
  status: 'PENDING' | 'SENT' | 'FAILED'
  created_at: string
  updated_at: string
}

export default function Home() {
  const [reminders, setReminders] = useState<Reminder[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  const fetchReminders = async () => {
    try {
      setLoading(true)
      const response = await fetch('http://localhost:8000/api/reminders/')
      if (!response.ok) {
        throw new Error('Failed to fetch reminders')
      }
      const data = await response.json()
      setReminders(data)
      setError(null)
    } catch (err) {
      setError(err instanceof Error ? err.message : 'An error occurred')
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    fetchReminders()
  }, [])

  const handleReminderCreated = () => {
    fetchReminders()
  }

  return (
    <div className="container">
      <h1>Email Reminder System</h1>
      
      <div className="card">
        <ReminderForm onReminderCreated={handleReminderCreated} />
      </div>

      <div className="card">
        <h2>Reminders</h2>
        {loading ? (
          <div className="loading">Loading reminders...</div>
        ) : error ? (
          <div className="error">Error: {error}</div>
        ) : (
          <ReminderList reminders={reminders} />
        )}
      </div>
    </div>
  )
}
