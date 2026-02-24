import Navbar from '../../components/layout/Navbar'
import Sidebar from '../../components/layout/Sidebar'
import { Outlet, Navigate, useLocation } from 'react-router-dom'
import { getRole, isAuthenticated } from '../../utils/auth'

const itemsByRole = {
  Admin: [
    { to: '/admin', label: 'Dashboard', end: true },
    { to: '/admin/manage-users', label: 'Manage Users' },
    { to: '/admin/roles', label: 'Role Management' },
    { to: '/admin/settings', label: 'Settings' },
    { to: '/admin/reports', label: 'Reports' },
  ],
  Teacher: [
    { to: '/teacher', label: 'My Classes', end: true },
    { to: '/teacher/attendance', label: 'Attendance' },
    { to: '/teacher/assignments', label: 'Assignments' },
    { to: '/teacher/grades', label: 'Grades' },
    { to: '/teacher/schedule', label: 'Schedule Classes' },
    { to: '/teacher/students', label: 'Student List' },
  ],
  Student: [
    { to: '/student', label: 'My Courses', end: true },
    { to: '/student/attendance', label: 'Attendance' },
    { to: '/student/grades', label: 'Grades' },
    { to: '/student/messages', label: 'Messages' },
    { to: '/student/records', label: 'Academic Record' },
  ],
  Administrator: [
    { to: '/administrator', label: 'Resource Management', end: true },
    { to: '/administrator/scheduling', label: 'Scheduling' },
    { to: '/administrator/reports', label: 'Reports' },
    { to: '/administrator/timetable', label: 'Timetable' },
  ],
}

export default function RoleLayout() {
  const location = useLocation()
  if (!isAuthenticated()) {
    return <Navigate to="/" state={{ from: location }} replace />
  }
  const role = getRole()
  const items = itemsByRole[role] || []
  const variant =
    role === 'Admin'
      ? 'blue'
      : role === 'Teacher'
      ? 'green'
      : role === 'Student'
      ? 'purple'
      : 'amber'
  const banner =
    variant === 'blue'
      ? 'from-blue-600 to-blue-500'
      : variant === 'green'
      ? 'from-green-600 to-green-500'
      : variant === 'purple'
      ? 'from-purple-600 to-purple-500'
      : 'from-amber-500 to-amber-400'
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <div className="flex flex-1">
        <Sidebar items={items} variant={variant} />
        <main className="flex-1 p-6 bg-gray-50">
          <div className="max-w-7xl mx-auto">
            <div className={`rounded-xl p-5 mb-6 text-white bg-gradient-to-r ${banner}`}>
              <div className="text-sm opacity-90">Role</div>
              <div className="text-2xl font-semibold">{role}</div>
            </div>
            <Outlet />
          </div>
        </main>
      </div>
    </div>
  )
}
