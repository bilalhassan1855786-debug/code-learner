'use client'

import { useState, useEffect } from 'react'
import { getCourses, saveCourses } from '@/lib/courseStorage'
import { Course } from '@/types/course'

export default function AdminPage() {
  const [courses, setCourses] = useState<Course[]>([])
  const [title, setTitle] = useState('')
  const [description, setDescription] = useState('')

  useEffect(() => {
    setCourses(getCourses())
  }, [])

  const addCourse = () => {
    const newCourse: Course = {
      id: Date.now(),
      title,
      slug: title.toLowerCase().replace(/ /g, '-'),
      description,
      image: '/next.jpg',
      lessons: [],
    }

    const updated = [...courses, newCourse]
    setCourses(updated)
    saveCourses(updated)
    setTitle('')
    setDescription('')
  }

  return (
    <div className="max-w-3xl mx-auto p-10">
      <h1 className="text-3xl font-bold mb-6">Admin Panel</h1>

      <input
        className="border p-3 w-full mb-3"
        placeholder="Course Title"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
      />

      <input
        className="border p-3 w-full mb-3"
        placeholder="Description"
        value={description}
        onChange={(e) => setDescription(e.target.value)}
      />

      <button
        onClick={addCourse}
        className="bg-black text-white px-6 py-3 rounded"
      >
        Add Course
      </button>
    </div>
  )
}