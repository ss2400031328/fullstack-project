import { Link, useNavigate } from 'react-router-dom'
import Button from '../common/Button'
import { clearRole, getRole } from '../../utils/auth'

export default function Navbar() {
  const navigate = useNavigate()
  const role = getRole()
  const variant =
    role === 'Admin'
      ? 'blue'
      : role === 'Teacher'
      ? 'green'
      : role === 'Student'
      ? 'purple'
      : 'amber'
  const borderClass =
    variant === 'blue'
      ? 'border-blue-600'
      : variant === 'green'
      ? 'border-green-600'
      : variant === 'purple'
      ? 'border-purple-600'
      : 'border-amber-500'
  const logout = () => {
    clearRole()
    navigate('/')
  }
  return (
    <div className={`w-full bg-white border-b-2 ${borderClass}`}>
      <div className="max-w-7xl mx-auto px-4 h-14 flex items-center justify-between">
        <Link to="/" className="text-lg font-semibold text-primary-700">
          EduERP
        </Link>
        <div className="flex items-center gap-4">
          <span className="text-sm text-gray-600">{role}</span>
          <Button onClick={logout} className="px-3 py-1 text-sm">
            Logout
          </Button>
        </div>
      </div>
    </div>
  )
}
