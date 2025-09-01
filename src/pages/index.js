import ShowSchools from '@/components/ShowSchools'
import { useState, useEffect } from 'react'

export default function Home() {
  const [schools, setSchools] = useState([])

  useEffect(() => {
    // Fetch schools from API
    fetchSchools()
  }, [])

  const fetchSchools = async () => {
    try {
      const response = await fetch('/api/schools')
      const data = await response.json()
      setSchools(data)
    } catch (error) {
      console.error('Error fetching schools:', error)
    }
  }

  return (
    <div className="gradient-bg min-h-screen">
      <ShowSchools schools={schools} />
    </div>
  )
}