/**
 * NEWS PAGE (/news)
 * This page will display the latest F1 and motorsport news.
 * We'll populate this with real API data and database content in a future session.
 */

export default function NewsPage() {
  return (
    <div className="max-w-7xl mx-auto py-16 px-4">
      <h1 className="text-6xl font-black italic tracking-tighter mb-4">
        LATEST <span className="text-racing-red">NEWS</span>
      </h1>
      <p className="text-xl text-body-text mb-12">
        Stay updated with breaking F1 and motorsport stories
      </p>
      
      {/* Placeholder content */}
      <div className="bg-gray-50 rounded-lg p-12 text-center">
        <p className="text-2xl font-bold text-body-text mb-4">
          Latest news will be fetched from NewsAPI and stored in Supabase
        </p>
        <p className="text-body-text">
          Coming in Phase 4: News System
        </p>
      </div>
    </div>
  )
}
