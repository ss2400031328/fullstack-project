import Card from '../../components/common/Card'
import FormField from '../../components/common/FormField'
import Button from '../../components/common/Button'
import { useState } from 'react'

export default function Settings() {
  const [inst, setInst] = useState('Springfield High School')
  const [tz, setTz] = useState('UTC')
  const save = (e) => {
    e.preventDefault()
    alert('Settings saved')
  }
  return (
    <div className="space-y-6">
      <div className="rounded-xl p-4 bg-gradient-to-r from-blue-600 to-blue-500 text-white">
        <h2 className="text-2xl font-semibold">Settings</h2>
      </div>
      <Card accentTop="blue">
        <form onSubmit={save} className="space-y-4 max-w-lg">
          <FormField label="Institution Name" value={inst} onChange={(e) => setInst(e.target.value)} />
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Timezone</label>
            <select value={tz} onChange={(e) => setTz(e.target.value)} className="form-field">
              <option>UTC</option>
              <option>GMT</option>
              <option>EST</option>
              <option>PST</option>
            </select>
          </div>
          <Button type="submit" variant="indigo">Save</Button>
        </form>
      </Card>
    </div>
  )
}
