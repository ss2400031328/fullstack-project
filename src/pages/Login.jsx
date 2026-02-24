import '../index.css'
import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import Button from '../components/common/Button'
import FormField from '../components/common/FormField'
import { roles, setRole } from '../utils/auth'

export default function Login() {
  const navigate = useNavigate()
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [role, setRoleState] = useState(roles[0])
  const [error, setError] = useState('')

  const onSubmit = (e) => {
    e.preventDefault()
    if (!email || !password) {
      setError('Email and password are required')
      return
    }
    setRole(role)
    if (role === 'Admin') navigate('/admin')
    else if (role === 'Teacher') navigate('/teacher')
    else if (role === 'Student') navigate('/student')
    else navigate('/administrator')
  }

  return (
    <div className="min-h-screen grid place-items-center bg-gradient-to-br from-indigo-600 to-blue-600 px-4">
      <div className="w-full max-w-md bg-white p-6 rounded-lg shadow">
        <div className="text-center mb-6">
          <div className="inline-block rounded-full bg-indigo-100 text-indigo-700 px-3 py-1 text-sm font-medium mb-2">
            EduERP
          </div>
          <h2 className="text-2xl font-semibold">Sign in</h2>
        </div>
        <form onSubmit={onSubmit} className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Role</label>
            <select
              value={role}
              onChange={(e) => setRoleState(e.target.value)}
              className="form-field"
            >
              {roles.map((r) => (
                <option key={r} value={r}>
                  {r}
                </option>
              ))}
            </select>
          </div>
          <FormField label="Email" name="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="you@example.com" />
          <FormField label="Password" name="password" type="password" value={password} onChange={(e) => setPassword(e.target.value)} placeholder="••••••••" />
          {error ? <div className="text-sm text-red-600">{error}</div> : null}
          <Button type="submit" className="w-full" variant="indigo">
            Login
          </Button>
        </form>
      </div>
    </div>
  )
}
