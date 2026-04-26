import Link from 'next/link'

export default function Navbar() {
  return (
    <nav className="bg-black text-white p-4 flex justify-between">
      <h1 className="text-xl font-bold">Code Learner</h1>
      <div className="space-x-6">
        <Link href="/">Home</Link>
        <Link href="/courses">Courses</Link>
        <Link href="/admin">Admin</Link>
        
      </div>
    </nav>
  )
}