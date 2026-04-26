import { defaultCourses } from '@/data/courses'
import Link from 'next/link'

export default async function CourseDetail({
  params,
}: {
  params: Promise<{ slug: string }>
}) {
  const { slug } = await params

  const course = defaultCourses.find((c) => c.slug === slug)

  if (!course) return <div className="p-10">Course not found</div>

  return (
    <div className="max-w-5xl mx-auto p-10">
      <h1 className="text-4xl font-bold">{course.title}</h1>
      <p className="text-gray-600 mt-4">{course.description}</p>

      <h2 className="text-2xl font-semibold mt-10 mb-6">Lessons</h2>

      <div className="space-y-4">
        {course.lessons.map((lesson, index) => (
          <Link
            key={index}
            href={`/course/${slug}/lesson/${index}`}
            className="block p-5 bg-gray-100 rounded shadow hover:bg-gray-200"
          >
            Lesson {index + 1}: {lesson.title}
          </Link>
        ))}
      </div>

      <Link
        href="/courses"
        className="inline-block mt-10 bg-black text-white px-6 py-3 rounded"
      >
        ← Back to Courses
      </Link>
    </div>
  )
}