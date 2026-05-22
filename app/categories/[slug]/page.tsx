// app/categories/[slug]/page.tsx
import { notFound } from 'next/navigation'
import { getCategoryBySlug, getPostsByCategory, getMetafieldValue } from '@/lib/cosmic'
import PostCard from '@/components/PostCard'

export default async function CategoryPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const category = await getCategoryBySlug(slug)

  if (!category) {
    notFound()
  }

  const posts = await getPostsByCategory(category.id)
  const description = getMetafieldValue(category.metadata?.description)

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-12">
      <section className="mb-12 pb-8 border-b border-gray-200">
        <p className="text-sm font-bold uppercase tracking-widest text-gray-500 mb-3">Category</p>
        <h1 className="text-4xl sm:text-5xl font-extrabold text-gray-900 mb-4">
          {getMetafieldValue(category.metadata?.name) || category.title}
        </h1>
        {description && <p className="text-lg text-gray-600 max-w-2xl">{description}</p>}
      </section>

      {posts.length === 0 ? (
        <p className="text-gray-500">No posts in this category yet.</p>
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