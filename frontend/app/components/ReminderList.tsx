'use client'

interface Reminder {
  id: number
  email: string
  message: string
  send_at: string
  status: 'PENDING' | 'SENT' | 'FAILED'
  created_at: string
  updated_at: string
}

interface ReminderListProps {
  reminders: Reminder[]
}

export default function ReminderList({ reminders }: ReminderListProps) {
  const formatDateTime = (dateString: string) => {
    const date = new Date(dateString)
    return date.toLocaleString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    })
  }

  const getStatusClass = (status: string) => {
    return `status status-${status.toLowerCase()}`
  }

  if (reminders.length === 0) {
    return <div>No reminders yet. Create one above!</div>
  }

  return (
    <div className="reminder-list">
      {reminders.map((reminder) => (
        <div key={reminder.id} className="reminder-item">
          <div className="reminder-header">
            <span className="reminder-email">{reminder.email}</span>
            <span className={getStatusClass(reminder.status)}>
              {reminder.status}
            </span>
          </div>
          <div className="reminder-message">{reminder.message}</div>
          <div className="reminder-time">
            Send at: {formatDateTime(reminder.send_at)}
          </div>
          <div className="reminder-time">
            Created: {formatDateTime(reminder.created_at)}
          </div>
        </div>
      ))}
    </div>
  )
}
