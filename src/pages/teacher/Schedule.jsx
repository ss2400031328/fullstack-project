import Card from '../../components/common/Card'
import Button from '../../components/common/Button'
import FormField from '../../components/common/FormField'
import { useState } from 'react'

export default function Schedule() {
  const [title, setTitle] = useState('')
  const [time, setTime] = useState('')
  const plan = (e) => {
    e.preventDefault()
    alert('Class scheduled')
    setTitle('')
    setTime('')
  }
  return (
    <div className="space-y-6">
      <div className="rounded-xl p-4 bg-gradient-to-r from-green-600 to-green-500 text-white">
        <h2 className="text-2xl font-semibold">Schedule Classes</h2>
      </div>
      <Card accentTop="green">
        <form onSubmit={plan} className="max-w-md space-y-4">
          <FormField label="Class Title" value={title} onChange={(e) => setTitle(e.target.value)} />
          <FormField label="Time" value={time} onChange={(e) => setTime(e.target.value)} placeholder="Mon 10:00" />
          <Button type="submit" variant="success">Schedule</Button>
        </form>
      </Card>
    </div>
  )
}
