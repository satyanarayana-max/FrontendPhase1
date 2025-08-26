import { useEffect, useState } from 'react'
import { teacherService } from '../../services/teacherService'
import toast from 'react-hot-toast'
import Loader from '../../components/Loader'
import Table from '../../components/Table'
import { useForm } from 'react-hook-form'

export default function TCourses() {
  const [rows, setRows] = useState([])
  const [loading, setLoading] = useState(true)
  const { register, handleSubmit, reset, formState: { isSubmitting } } = useForm()

  const load = async () => {
    try {
      setLoading(true)
      const data = await teacherService.listCourses()
      setRows(data)
    } catch {
      toast.error('Failed to load courses')
    } finally { setLoading(false) }
  }
  useEffect(() => { load() }, [])

  const onCreate = async (data) => {
    try {
      await teacherService.createCourse(data)
      toast.success('Course created')
      reset(); load()
    } catch { toast.error('Create failed') }
  }

  return (
    <div className="space-y-4">
      <h2 className="text-xl font-semibold">Courses</h2>
      <form onSubmit={handleSubmit(onCreate)} className="bg-white p-4 rounded shadow space-y-2 max-w-lg">
        <div className="font-medium">Add Course</div>
        <input {...register('title', { required: true })} placeholder="Title" className="w-full border rounded px-3 py-2" />
        <textarea {...register('description')} placeholder="Description" className="w-full border rounded px-3 py-2" />
        <button disabled={isSubmitting} className="bg-blue-600 text-white rounded px-4 py-2">{isSubmitting ? 'Saving…' : 'Add Course'}</button>
      </form>

      {loading ? <Loader /> :
        <Table columns={[
          { header: 'ID', accessor: 'id' },
          { header: 'Title', accessor: 'title' },
        ]} data={rows} actions={[
          { label: 'Update', onClick: () => toast('Implement update UI…') },
          { label: 'Delete', variant: 'danger', onClick: async (row) => {
            if (!confirm('Delete course?')) return
            try { await teacherService.deleteCourse(row.id); toast.success('Deleted'); load() } catch { toast.error('Delete failed') }
          }}
        ]} />
      }
    </div>
  )
}
