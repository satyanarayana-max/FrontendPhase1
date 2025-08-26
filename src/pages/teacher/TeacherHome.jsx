import { Routes, Route, Navigate } from 'react-router-dom'
import Sidebar from '../../components/Sidebar'
import Layout from '../../components/Layout'
import TeacherDashboard from './TeacherDashboard'
import TStudents from './TStudents'
import TCourses from './TCourses'
import TQuizzes from './TQuizzes'
import Monitor from './Monitor'

export default function TeacherHome() {
  const items = [
    { label: 'Dashboard', to: '/teacher/home' },
    { label: 'Students', to: '/teacher/home/students' },
    { label: 'Courses', to: '/teacher/home/courses' },
    { label: 'Quizzes', to: '/teacher/home/quizzes' },
    { label: 'Monitor Student', to: '/teacher/home/monitor' },
  ]
  return (
    <Layout sidebar={<Sidebar items={items} role="TEACHER" />}>
      <Routes>
        <Route index element={<TeacherDashboard />} />
        <Route path="students" element={<TStudents />} />
        <Route path="courses" element={<TCourses />} />
        <Route path="quizzes" element={<TQuizzes />} />
        <Route path="monitor" element={<Monitor />} />
        <Route path="*" element={<Navigate to="/teacher/home" />} />
      </Routes>
    </Layout>
  )
}
