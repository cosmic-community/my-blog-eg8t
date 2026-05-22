export default function Footer() {
  return (
    <footer className="border-t border-gray-200 bg-gray-50 mt-16">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-8 text-center text-gray-600 text-sm">
        <p>© {new Date().getFullYear()} My Blog. Powered by Cosmic CMS.</p>
      </div>
    </footer>
  )
}