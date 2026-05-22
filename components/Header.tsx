import Link from 'next/link'

export default function Header() {
  return (
    <header className="border-b border-gray-200 bg-white sticky top-0 z-40 backdrop-blur-sm bg-white/90">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-4 flex items-center justify-between">
        <Link href="/" className="text-2xl font-bold tracking-tight text-gray-900 hover:text-gray-600 transition-colors">
          My Blog
        </Link>
        <nav className="flex items-center gap-6 text-sm font-medium">
          <Link href="/" className="text-gray-700 hover:text-gray-900 transition-colors">Home</Link>
          <Link href="/posts" className="text-gray-700 hover:text-gray-900 transition-colors">Posts</Link>
          <Link href="/authors" className="text-gray-700 hover:text-gray-900 transition-colors">Authors</Link>
          <Link href="/categories" className="text-gray-700 hover:text-gray-900 transition-colors">Categories</Link>
        </nav>
      </div>
    </header>
  )
}