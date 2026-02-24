import './index.css'
import { Routes, Route } from 'react-router-dom'
import Login from './pages/Login'
import RoleLayout from './pages/layouts/RoleLayout'
import AdminDashboard from './pages/admin/AdminDashboard'
import ManageUsers from './pages/admin/ManageUsers'
import RoleManagement from './pages/admin/RoleManagement'
import Settings from './pages/admin/Settings'
import AdminReports from './pages/admin/Reports'
import TeacherDashboard from './pages/teacher/TeacherDashboard'
import TeacherAttendance from './pages/teacher/Attendance'
import Assignments from './pages/teacher/Assignments'
import TeacherGrades from './pages/teacher/Grades'
import Schedule from './pages/teacher/Schedule'
import Students from './pages/teacher/Students'
import StudentDashboard from './pages/student/StudentDashboard'
import StudentAttendance from './pages/student/Attendance'
import StudentGrades from './pages/student/Grades'
import Messages from './pages/student/Messages'
import Records from './pages/student/Records'
import AdministDashboard from './pages/administrator/AdministDashboard'
import Scheduling from './pages/administrator/Scheduling'
import AdmReports from './pages/administrator/Reports'
import Timetable from './pages/administrator/Timetable'

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<Login />} />
      <Route element={<RoleLayout />}>
        <Route path="/admin">
          <Route index element={<AdminDashboard />} />
          <Route path="manage-users" element={<ManageUsers />} />
          <Route path="roles" element={<RoleManagement />} />
          <Route path="settings" element={<Settings />} />
          <Route path="reports" element={<AdminReports />} />
        </Route>
        <Route path="/teacher">
          <Route index element={<TeacherDashboard />} />
          <Route path="attendance" element={<TeacherAttendance />} />
          <Route path="assignments" element={<Assignments />} />
          <Route path="grades" element={<TeacherGrades />} />
          <Route path="schedule" element={<Schedule />} />
          <Route path="students" element={<Students />} />
        </Route>
        <Route path="/student">
          <Route index element={<StudentDashboard />} />
          <Route path="attendance" element={<StudentAttendance />} />
          <Route path="grades" element={<StudentGrades />} />
          <Route path="messages" element={<Messages />} />
          <Route path="records" element={<Records />} />
        </Route>
        <Route path="/administrator">
          <Route index element={<AdministDashboard />} />
          <Route path="scheduling" element={<Scheduling />} />
          <Route path="reports" element={<AdmReports />} />
          <Route path="timetable" element={<Timetable />} />
        </Route>
      </Route>
    </Routes>
  )
}
