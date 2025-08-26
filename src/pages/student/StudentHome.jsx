import { Routes, Route, Navigate } from 'react-router-dom'
import Sidebar from '../../components/Sidebar'
import Layout from '../../components/Layout'
import StudentDashboard from './StudentDashboard'
import AllCourses from './AllCourses'
import MyCourses from './MyCourses'
import SQuizzes from './SQuizzes'
import Performance from './Performance'

export default function StudentHome() {
  const items = [
    { label: 'Dashboard', to: '/student/home' },
    { label: 'Courses', to: '/student/home/courses' },
    { label: 'My Courses', to: '/student/home/my-courses' },
    { label: 'Quiz', to: '/student/home/quizzes' },
    { label: 'Performance', to: '/student/home/performance' },
  ]
  return (
    <Layout sidebar={<Sidebar items={items} role="STUDENT" />}>
      <Routes>
        <Route index element={<StudentDashboard />} />
        <Route path="courses" element={<AllCourses />} />
        <Route path="my-courses" element={<MyCourses />} />
        <Route path="quizzes" element={<SQuizzes />} />
        <Route path="performance" element={<Performance />} />
        <Route path="*" element={<Navigate to="/student/home" />} />
      </Routes>
    </Layout>
  )
}
