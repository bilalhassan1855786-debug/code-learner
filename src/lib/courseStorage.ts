import { Course } from '@/types/course'
import { defaultCourses } from '@/data/courses'

export const getCourses = (): Course[] => {
  if (typeof window === 'undefined') return defaultCourses

  const stored = localStorage.getItem('courses')
  return stored ? JSON.parse(stored) : defaultCourses
}

export const saveCourses = (courses: Course[]) => {
  localStorage.setItem('courses', JSON.stringify(courses))
}