/**
 * TEAMS PAGE (/teams)
 * This page will display all F1 constructor teams with their stats and standings.
 * We'll populate this with real API data in a future session.
 */

export default function TeamsPage() {
  return (
    <div className="max-w-7xl mx-auto py-16 px-4">
      <h1 className="text-6xl font-black italic tracking-tighter mb-4">
        <span className="text-racing-red">CONSTRUCTOR</span> STANDINGS
      </h1>
      <p className="text-xl text-body-text mb-12">
        2026 Formula 1 World Championship
      </p>
      
      {/* Placeholder content */}
      <div className="bg-gray-50 rounded-lg p-12 text-center">
        <p className="text-2xl font-bold text-body-text mb-4">
          Constructor standings will be loaded from the Ergast API
        </p>
        <p className="text-body-text">
          Coming in Phase 3: API Integration
        </p>
      </div>
    </div>
  )
}
