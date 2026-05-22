// app/posts/[slug]/page.tsx
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { getPostBySlug, getMetafieldValue } from '@/lib/cosmic'

export default async function PostPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const post = await getPostBySlug(slug)

  if (!post) {
    notFound()
  }

  const featuredImage = post.metadata?.featured_image
  const author = post.metadata?.author
  const categories = post.metadata?.categories
  const content = getMetafieldValue(post.metadata?.content)
  const tags = getMetafieldValue(post.metadata?.tags)

  return (
    <article className="max-w-3xl mx-auto px-4 sm:px-6 py-12">
      {/* Header */}
      <header className="mb-10">
        {categories && categories.length > 0 && (
          <div className="flex flex-wrap gap-2 mb-6">
            {categories.map((cat) => (
              <Link
                key={cat.id}
                href={`/categories/${cat.slug}`}
                className="text-xs font-semibold uppercase tracking-wider text-gray-600 bg-gray-100 hover:bg-gray-200 px-3 py-1 rounded-full transition-colors"
              >
                {getMetafieldValue(cat.metadata?.name) || cat.title}
              </Link>
            ))}
          </div>
        )}
        <h1 className="text-4xl sm:text-5xl font-extrabold text-gray-900 mb-6 leading-tight">
          {getMetafieldValue(post.metadata?.title) || post.title}
        </h1>
        {author && (
          <Link href={`/authors/${author.slug}`} className="flex items-center gap-3 group">
            {author.metadata?.profile_picture && (
              <img
                src={`${author.metadata.profile_picture.imgix_url}?w=96&h=96&fit=crop&auto=format,compress`}
                alt={author.title}
                width={48}
                height={48}
                className="w-12 h-12 rounded-full object-cover"
              />
            )}
            <div>
              <p className="text-sm font-semibold text-gray-900 group-hover:text-gray-600">
                {getMetafieldValue(author.metadata?.name) || author.title}
              </p>
              <p className="text-xs text-gray-500">
                {new Date(post.created_at).toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })}
              </p>
            </div>
          </Link>
        )}
      </header>

      {/* Featured Image */}
      {featuredImage && (
        <div className="aspect-[16/9] overflow-hidden rounded-2xl bg-gray-100 mb-10">
          <img
            src={`${featuredImage.imgix_url}?w=1600&h=900&fit=crop&auto=format,compress`}
            alt={post.title}
            width={800}
            height={450}
            className="w-full h-full object-cover"
          />
        </div>
      )}

      {/* Content */}
      {content && (
        <div
          className="prose prose-lg max-w-none prose-headings:font-bold prose-a:text-gray-900 prose-a:underline"
          dangerouslySetInnerHTML={{ __html: content }}
        />
      )}

      {/* Tags */}
      {tags && (
        <div className="mt-12 pt-8 border-t border-gray-200">
          <p className="text-sm text-gray-500">
            <span className="font-semibold text-gray-700">Tags:</span> {tags}
          </p>
        </div>
      )}
    </article>
  )
}