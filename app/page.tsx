import Link from 'next/link'
import { getAllPosts, getAllCategories, getMetafieldValue } from '@/lib/cosmic'
import PostCard from '@/components/PostCard'

export default async function HomePage() {
  const [posts, categories] = await Promise.all([
    getAllPosts(),
    getAllCategories()
  ])

  const featuredPost = posts[0]
  const recentPosts = posts.slice(1, 7)

  return (
    <div>
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-gray-50 to-white border-b border-gray-100">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-16 sm:py-24">
          <div className="max-w-3xl">
            <h1 className="text-5xl sm:text-6xl font-extrabold tracking-tight text-gray-900 mb-6">
              Stories, ideas & inspiration.
            </h1>
            <p className="text-xl text-gray-600 leading-relaxed">
              A creative portfolio of writing on design, technology, and the human experience.
            </p>
          </div>
        </div>
      </section>

      {/* Featured Post */}
      {featuredPost && (
        <section className="max-w-6xl mx-auto px-4 sm:px-6 py-16">
          <h2 className="text-sm font-bold uppercase tracking-widest text-gray-500 mb-8">Featured</h2>
          <Link href={`/posts/${featuredPost.slug}`} className="group block">
            <article className="grid md:grid-cols-2 gap-8 items-center">
              {featuredPost.metadata?.featured_image && (
                <div className="aspect-[4/3] overflow-hidden rounded-2xl bg-gray-100">
                  <img
                    src={`${featuredPost.metadata.featured_image.imgix_url}?w=1200&h=900&fit=crop&auto=format,compress`}
                    alt={featuredPost.title}
                    width={600}
                    height={450}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                  />
                </div>
              )}
              <div>
                {featuredPost.metadata?.categories && featuredPost.metadata.categories.length > 0 && (
                  <div className="flex flex-wrap gap-2 mb-4">
                    {featuredPost.metadata.categories.slice(0, 2).map((cat) => (
                      <span key={cat.id} className="text-xs font-semibold uppercase tracking-wider text-gray-600 bg-gray-100 px-3 py-1 rounded-full">
                        {getMetafieldValue(cat.metadata?.name) || cat.title}
                      </span>
                    ))}
                  </div>
                )}
                <h3 className="text-3xl sm:text-4xl font-bold text-gray-900 group-hover:text-gray-600 transition-colors mb-4">
                  {getMetafieldValue(featuredPost.metadata?.title) || featuredPost.title}
                </h3>
                {featuredPost.metadata?.author && (
                  <p className="text-gray-500">
                    By {getMetafieldValue(featuredPost.metadata.author.metadata?.name) || featuredPost.metadata.author.title}
                  </p>
                )}
              </div>
            </article>
          </Link>
        </section>
      )}

      {/* Recent Posts */}
      {recentPosts.length > 0 && (
        <section className="max-w-6xl mx-auto px-4 sm:px-6 py-16 border-t border-gray-100">
          <div className="flex items-center justify-between mb-8">
            <h2 className="text-sm font-bold uppercase tracking-widest text-gray-500">Recent Posts</h2>
            <Link href="/posts" className="text-sm font-medium text-gray-700 hover:text-gray-900">View all →</Link>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {recentPosts.map((post) => (
              <PostCard key={post.id} post={post} />
            ))}
          </div>
        </section>
      )}

      {/* Categories */}
      {categories.length > 0 && (
        <section className="max-w-6xl mx-auto px-4 sm:px-6 py-16 border-t border-gray-100">
          <h2 className="text-sm font-bold uppercase tracking-widest text-gray-500 mb-8">Explore Categories</h2>
          <div className="flex flex-wrap gap-3">
            {categories.map((category) => (
              <Link
                key={category.id}
                href={`/categories/${category.slug}`}
                className="px-5 py-3 bg-gray-100 hover:bg-gray-900 hover:text-white text-gray-900 rounded-full font-medium transition-colors"
              >
                {getMetafieldValue(category.metadata?.name) || category.title}
              </Link>
            ))}
          </div>
        </section>
      )}

      {posts.length === 0 && (
        <section className="max-w-6xl mx-auto px-4 sm:px-6 py-16 text-center">
          <p className="text-gray-500">No posts yet. Check back soon!</p>
        </section>
      )}
    </div>
  )
}