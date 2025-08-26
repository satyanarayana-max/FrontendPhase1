import { useEffect, useState } from 'react'
import { studentService } from '../../services/studentService'
import toast from 'react-hot-toast'
import Loader from '../../components/Loader'

export default function Performance() {
  const [data, setData] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const load = async () => {
      try { setLoading(true); const res = await studentService.performance(); setData(res) }
      catch { toast.error('Failed to load performance') }
      finally { setLoading(false) }
    }
    load()
  }, [])

  if (loading) return <Loader />

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
      <div className="bg-white rounded shadow p-4">
        <div className="font-medium mb-2">My Courses</div>
        <ul className="list-disc list-inside text-sm">
          {data?.courses?.map(c => <li key={c.id}>{c.title}</li>)}
        </ul>
      </div>
      <div className="bg-white rounded shadow p-4">
        <div className="font-medium mb-2">Quiz Performance</div>
        <ul className="list-disc list-inside text-sm">
          {data?.quizzes?.map(q => <li key={q.id}>{q.title} — {q.score ?? '—'}%</li>)}
        </ul>
      </div>
    </div>
  )
}
