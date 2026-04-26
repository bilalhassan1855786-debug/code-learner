import Link from 'next/link'
import { Course } from '@/types/course'

export default function CourseCard({ course }: { course: Course }) {
  return (
    <div className="border rounded-lg shadow p-4">
      <img src={course.image} className="rounded mb-4" />
      <h3 className="text-xl font-bold">{course.title}</h3>
      <p className="text-gray-600">{course.description}</p>
      <Link
        href={`/course/${course.slug}`}
        className="text-blue-600 mt-2 inline-block"
      >
        View Course →
      </Link>
    </div>
  )
}