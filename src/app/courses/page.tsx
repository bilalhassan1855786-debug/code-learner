'use client'

import { useEffect, useState } from 'react'
import { getCourses } from '@/lib/courseStorage'
import CourseCard from '@/components/CourseCard'
import { Course } from '@/types/course'

export default function CoursesPage() {
  const [courses, setCourses] = useState<Course[]>([])

  useEffect(() => {
    setCourses(getCourses())
  }, [])

  return (
    <div className="grid md:grid-cols-3 gap-6 p-10">
      {courses.map((course) => (
        <CourseCard key={course.id} course={course} />
      ))}
    </div>
  )
}