import { defaultCourses } from '@/data/courses'
import Link from 'next/link'

export default async function LessonPage({
  params,
}: {
  params: Promise<{ slug: string; index: string }>
}) {
  const { slug, index } = await params

  const course = defaultCourses.find((c) => c.slug === slug)

  if (!course) return <div className="p-10">Course not found</div>

  const lesson = course.lessons[Number(index)]

  if (!lesson) return <div className="p-10">Lesson not found</div>

  return (
    <div className="max-w-4xl mx-auto p-10">
      <h1 className="text-3xl font-bold mb-6">{lesson.title}</h1>

      <pre className="bg-gray-100 p-6 rounded whitespace-pre-wrap">
        {lesson.content}
      </pre>

      <Link
        href={`/course/${slug}`}
        className="inline-block mt-10 bg-black text-white px-6 py-3 rounded"
      >
        ← Back to Lessons
      </Link>
    </div>
  )
}