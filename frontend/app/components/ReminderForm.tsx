'use client'

import { useState } from 'react'

interface ReminderFormProps {
  onReminderCreated: () => void
}

export default function ReminderForm({ onReminderCreated }: ReminderFormProps) {
  const [email, setEmail] = useState('')
  const [message, setMessage] = useState('')
  const [minutes, setMinutes] = useState('')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [success, setSuccess] = useState<string | null>(null)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setError(null)
    setSuccess(null)

    // Validation
    if (!email || !message || !minutes) {
      setError('Please fill in all fields')
      return
    }

    const minutesNum = parseInt(minutes, 10)
    if (isNaN(minutesNum) || minutesNum <= 0) {
      setError('Please enter a valid number of minutes')
      return
    }

    // Convert minutes to datetime
    const sendAt = new Date()
    sendAt.setMinutes(sendAt.getMinutes() + minutesNum)

    try {
      setLoading(true)
      const response = await fetch('http://localhost:8000/api/reminders/', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          email,
          message,
          send_at: sendAt.toISOString(),
        }),
      })

      if (!response.ok) {
        const errorData = await response.json()
        throw new Error(errorData.message || 'Failed to create reminder')
      }

      setSuccess('Reminder created successfully!')
      setEmail('')
      setMessage('')
      setMinutes('')
      onReminderCreated()
    } catch (err) {
      setError(err instanceof Error ? err.message : 'An error occurred')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div>
      <h2>Create New Reminder</h2>
      {error && <div className="error">{error}</div>}
      {success && <div className="success">{success}</div>}
      <form onSubmit={handleSubmit}>
        <div className="form-group">
          <label htmlFor="email">Email</label>
          <input
            type="email"
            id="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="recipient@example.com"
            required
          />
        </div>
        <div className="form-group">
          <label htmlFor="message">Message</label>
          <textarea
            id="message"
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            placeholder="Enter your reminder message..."
            required
          />
        </div>
        <div className="form-group">
          <label htmlFor="minutes">Send after (minutes)</label>
          <input
            type="number"
            id="minutes"
            value={minutes}
            onChange={(e) => setMinutes(e.target.value)}
            placeholder="30"
            min="1"
            required
          />
        </div>
        <button type="submit" disabled={loading}>
          {loading ? 'Creating...' : 'Create Reminder'}
        </button>
      </form>
    </div>
  )
}
