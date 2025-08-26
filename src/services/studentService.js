import http from './http'

export const studentService = {
  listCourses: () => http.get('courses').then(r => r.data),
  enroll: (courseId) => http.post(`/{id}/enroll`).then(r => r.data),
  myCourses: () => http.get('courses').then(r => r.data),
  myQuizzes: () => http.get('quiz').then(r => r.data),
  performance: () => http.get('performance').then(r => r.data),
}
