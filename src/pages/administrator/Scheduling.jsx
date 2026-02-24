import '../../index.css'
import Card from '../../components/common/Card'
import FormField from '../../components/common/FormField'
import Button from '../../components/common/Button'
import { useState } from 'react'

export default function Scheduling() {
  const [resource, setResource] = useState('')
  const [time, setTime] = useState('')
  const schedule = (e) => {
    e.preventDefault()
    alert('Scheduled')
    setResource('')
    setTime('')
  }
  return (
    <div className="space-y-6">
      <div className="rounded-xl p-4 bg-gradient-to-r from-amber-500 to-amber-400 text-white">
        <h2 className="text-2xl font-semibold">Scheduling</h2>
      </div>
      <Card accentTop="amber">
        <form onSubmit={schedule} className="space-y-4 max-w-md">
          <FormField label="Resource" value={resource} onChange={(e) => setResource(e.target.value)} />
          <FormField label="Time" value={time} onChange={(e) => setTime(e.target.value)} placeholder="Tue 09:00" />
          <Button type="submit" variant="warning">Schedule</Button>
        </form>
      </Card>
    </div>
  )
}
