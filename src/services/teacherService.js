import http from './http'

export const teacherService = {
  // Students
  listStudents: () => http.get('/teacher/students').then(r => r.data),
  updateStudent: (id, data) => http.put(`/teacher/students/${id}`, data).then(r => r.data),
  deleteStudent: (id) => http.delete(`/teacher/students/${id}`).then(r => r.data),
  // Courses
  listCourses: () => {
    console.log('Fetching courses from /api/courses');
    return http.get('courses')
      .then(r => {
        console.log('Response from /api/courses:', r.data);
        return r.data;
      })
      .catch(err => {
        console.error('Error fetching courses:', err.response?.data || err);
        throw err;
      });
  },
  createCourse: (data) => http.post('courses', data).then(r => r.data),
  updateCourse: (id, data) => http.put(`courses/${id}`, data).then(r => r.data),
  deleteCourse: (id) => http.delete(`courses/${id}`).then(r => r.data),
  // Quiz
  // listQuizzes: () => http.get('quiz').then(r => r.data),
  listQuizzes: () => {
  return http.get('quiz')
    .then(r => r.data)
    .catch(err => {
      console.error('Quiz fetch error:', err.response?.data || err.message)
      throw err
    })
},

  createQuiz: (data) => http.post('quiz', data).then(r => r.data),
  updateQuiz: (id, data) => http.put(`quiz/${id}`, data).then(r => r.data),
  deleteQuiz: (id) => http.delete(`quiz/${id}`).then(r => r.data),
  // Monitor student
  monitorStudent: (studentId) => http.get(`/teacher/monitor/${studentId}`).then(r => r.data),
}
