import { useEffect, useState } from 'react'
import { studentService } from '../../services/studentService'
import toast from 'react-hot-toast'
import Loader from '../../components/Loader'

export default function SQuizzes() {
  const [rows, setRows] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const load = async () => {
      try { setLoading(true); const data = await studentService.myQuizzes(); setRows(data) }
      catch { toast.error('Failed to load quizzes') }
      finally { setLoading(false) }
    }
    load()
  }, [])

  if (loading) return <Loader />

  return (
    <div className="space-y-3">
      <h2 className="text-xl font-semibold">Available Quizzes</h2>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {rows.map(q => (
          <div key={q.id} className="bg-white rounded shadow p-4">
            <div className="font-medium">{q.title}</div>
            <div className="text-sm text-gray-600">Questions: {q.questionCount ?? '—'}</div>
            <button className="mt-3 px-3 py-1 bg-blue-600 text-white rounded">Start</button>
          </div>
        ))}
      </div>
    </div>
  )
}
