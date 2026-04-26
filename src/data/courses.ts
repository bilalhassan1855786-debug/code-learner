import { Course } from '@/types/course'

export const defaultCourses: Course[] = [
  {
    id: 1,
    title: 'Next.js Mastery',
    slug: 'nextjs-mastery',
    description: 'Complete Next.js guide',
    image: '/next.jpg',
    lessons: [
      { title: 'Intro to Next.js', content: 'Next.js React framework hai...' },
      { title: 'App Router', content: 'App router folder structure...' },
    ],
  },
  {
    id: 2,
    title: 'TypeScript Pro',
    slug: 'typescript-pro',
    description: 'Learn TypeScript deeply',
    image: '/ts.jpg',
    lessons: [
      { title: 'Types Basics', content: 'string, number, boolean...' },
    ],
  },
  {
    id: 3,
    title: 'React Fundamentals',
    slug: 'react-fundamentals',
    description: 'React from scratch',
    image: '/react.jpg',
    lessons: [
      { title: 'JSX & Components', content: 'JSX kya hota hai...' },
    ],
  },
  {
    id: 4,
    title: 'Tailwind CSS',
    slug: 'tailwind-css',
    description: 'Modern styling with Tailwind',
    image: '/tailwind.jpg',
    lessons: [
      { title: 'Utility classes', content: 'p-4, m-4, flex...' },
    ],
  },
  {
    id: 5,
    title: 'JavaScript Advanced',
    slug: 'javascript-advanced',
    description: 'Deep JS concepts',
    image: '/js.jpg',
    lessons: [
      { title: 'Closures', content: 'Closure ka concept...' },
    ],
  },
]