export interface Lesson {
  title: string
  content: string
}

export interface Course {
  id: number
  title: string
  slug: string
  description: string
  image: string
  lessons: Lesson[]
}