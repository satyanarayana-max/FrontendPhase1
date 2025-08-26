import { useEffect, useState } from 'react'
import { studentService } from '../../services/studentService'
import toast from 'react-hot-toast'
import Loader from '../../components/Loader'

export default function MyCourses() {
  const [rows, setRows] = useState([])
  const [loading, setLoading] = useState(true)
  useEffect(() => {
    const load = async () => {
      try { setLoading(true); const data = await studentService.myCourses(); setRows(data) }
      catch { toast.error('Failed to load') }
      finally { setLoading(false) }
    }
    load()
  }, [])

  if (loading) return <Loader />

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
      {rows.map(c => (
        <div key={c.id} className="bg-white rounded shadow p-4">
          <div className="font-medium">{c.title}</div>
          <div className="text-sm text-gray-600">{c.description}</div>
        </div>
      ))}
    </div>
  )
}
