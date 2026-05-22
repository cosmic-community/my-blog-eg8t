// app/authors/[slug]/page.tsx
import { notFound } from 'next/navigation'
import { getAuthorBySlug, getPostsByAuthor, getMetafieldValue } from '@/lib/cosmic'
import PostCard from '@/components/PostCard'

export default async function AuthorPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const author = await getAuthorBySlug(slug)

  if (!author) {
    notFound()
  }

  const posts = await getPostsByAuthor(author.id)
  const email = getMetafieldValue(author.metadata?.email)
  const bio = getMetafieldValue(author.metadata?.bio)

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-12">
      <section className="mb-12 pb-12 border-b border-gray-200">
        <div className="flex flex-col sm:flex-row items-start sm:items-center gap-6">
          {author.metadata?.profile_picture ? (
            <img
              src={`${author.metadata.profile_picture.imgix_url}?w=240&h=240&fit=crop&auto=format,compress`}
              alt={author.title}
              width={120}
              height={120}
              className="w-30 h-30 rounded-full object-cover"
              style={{ width: '120px', height: '120px' }}
            />
          ) : (
            <div className="w-30 h-30 rounded-full bg-gray-200 flex items-center justify-center text-5xl font-bold text-gray-500" style={{ width: '120px', height: '120px' }}>
              {(getMetafieldValue(author.metadata?.name) || author.title).charAt(0)}
            </div>
          )}
          <div className="flex-1">
            <h1 className="text-4xl font-extrabold text-gray-900 mb-2">
              {getMetafieldValue(author.metadata?.name) || author.title}
            </h1>
            {bio && <p className="text-lg text-gray-600 mb-2">{bio}</p>}
            {email && (
              <a href={`mailto:${email}`} className="text-sm text-gray-500 hover:text-gray-900">
                {email}
              </a>
            )}
          </div>
        </div>
      </section>

      <h2 className="text-2xl font-bold text-gray-900 mb-6">
        Posts by {getMetafieldValue(author.metadata?.name) || author.title}
      </h2>
      {posts.length === 0 ? (
        <p className="text-gray-500">No posts by this author yet.</p>
      ) : (
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {posts.map((post) => (
            <PostCard key={post.id} post={post} />
          ))}
        </div>
      )}
    </div>
  )
}