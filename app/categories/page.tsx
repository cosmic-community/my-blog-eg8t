import Link from 'next/link'
import { getAllCategories, getMetafieldValue } from '@/lib/cosmic'

export default async function CategoriesPage() {
  const categories = await getAllCategories()

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-12">
      <div className="mb-12">
        <h1 className="text-4xl sm:text-5xl font-extrabold text-gray-900 mb-4">Categories</h1>
        <p className="text-lg text-gray-600">Browse posts by topic.</p>
      </div>

      {categories.length === 0 ? (
        <p className="text-gray-500">No categories found.</p>
      ) : (
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {categories.map((category) => (
            <Link
              key={category.id}
              href={`/categories/${category.slug}`}
              className="group p-6 bg-white border border-gray-200 rounded-xl hover:border-gray-900 hover:shadow-lg transition-all"
            >
              <h2 className="text-xl font-bold text-gray-900 group-hover:text-gray-600 transition-colors mb-2">
                {getMetafieldValue(category.metadata?.name) || category.title}
              </h2>
              {category.metadata?.description && (
                <p className="text-gray-600 text-sm line-clamp-3">
                  {getMetafieldValue(category.metadata.description)}
                </p>
              )}
            </Link>
          ))}
        </div>
      )}
    </div>
  )
}