import { useEffect, useState } from 'react'
import { studentService } from '../../services/studentService'
import toast from 'react-hot-toast'
import Loader from '../../components/Loader'

export default function AllCourses() {
  const [rows, setRows] = useState([])
  const [loading, setLoading] = useState(true)

  const load = async () => {
    try { setLoading(true); const data = await studentService.listCourses(); setRows(data) }
    catch { toast.error('Failed to load courses') }
    finally { setLoading(false) }
  }
  useEffect(() => { load() }, [])

  const enroll = async (id) => {
    try { await studentService.enroll(id); toast.success('Enrolled'); load() }
    catch { toast.error('Enroll failed') }
  }

  if (loading) return <Loader />

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
      {rows.map(c => (
        <div key={c.id} className="bg-white rounded shadow p-4">
          <div className="font-medium">{c.title}</div>
          <div className="text-sm text-gray-600">{c.description}</div>
          <button onClick={() => enroll(c.id)} className="mt-3 px-3 py-1 bg-blue-600 text-white rounded">Enroll</button>
        </div>
      ))}
    </div>
  )
}
