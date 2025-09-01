import AddSchool from '@/components/AddSchool'
import { useRouter } from 'next/router'

export default function AddSchoolPage() {
  const router = useRouter()

  const handleSchoolAdded = () => {
    // Redirect to home page after adding school
    router.push('/')
  }

  return (
    <div className="gradient-bg min-h-screen">
      <AddSchool onSchoolAdded={handleSchoolAdded} />
    </div>
  )
}