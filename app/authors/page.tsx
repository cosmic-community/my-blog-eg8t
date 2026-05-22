import Link from 'next/link'
import { getAllAuthors, getMetafieldValue } from '@/lib/cosmic'

export default async function AuthorsPage() {
  const authors = await getAllAuthors()

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-12">
      <div className="mb-12">
        <h1 className="text-4xl sm:text-5xl font-extrabold text-gray-900 mb-4">Authors</h1>
        <p className="text-lg text-gray-600">Meet the writers behind our content.</p>
      </div>

      {authors.length === 0 ? (
        <p className="text-gray-500">No authors found.</p>
      ) : (
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {authors.map((author) => (
            <Link
              key={author.id}
              href={`/authors/${author.slug}`}
              className="group p-6 bg-white border border-gray-200 rounded-xl hover:border-gray-300 hover:shadow-lg transition-all"
            >
              <div className="flex items-center gap-4 mb-4">
                {author.metadata?.profile_picture ? (
                  <img
                    src={`${author.metadata.profile_picture.imgix_url}?w=128&h=128&fit=crop&auto=format,compress`}
                    alt={author.title}
                    width={64}
                    height={64}
                    className="w-16 h-16 rounded-full object-cover"
                  />
                ) : (
                  <div className="w-16 h-16 rounded-full bg-gray-200 flex items-center justify-center text-2xl font-bold text-gray-500">
                    {(getMetafieldValue(author.metadata?.name) || author.title).charAt(0)}
                  </div>
                )}
                <h2 className="text-xl font-bold text-gray-900 group-hover:text-gray-600 transition-colors">
                  {getMetafieldValue(author.metadata?.name) || author.title}
                </h2>
              </div>
              {author.metadata?.bio && (
                <p className="text-gray-600 text-sm line-clamp-3">
                  {getMetafieldValue(author.metadata.bio)}
                </p>
              )}
            </Link>
          ))}
        </div>
      )}
    </div>
  )
}