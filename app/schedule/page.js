/**
 * SCHEDULE PAGE (/schedule)
 * This page will display the full 2026 F1 race calendar.
 * We'll populate this with real API data in a future session.
 */

export default function SchedulePage() {
  return (
    <div className="max-w-7xl mx-auto py-16 px-4">
      <h1 className="text-6xl font-black italic tracking-tighter mb-4">
        2026 <span className="text-racing-red">RACE</span> CALENDAR
      </h1>
      <p className="text-xl text-body-text mb-12">
        Complete Formula 1 World Championship schedule
      </p>
      
      {/* Placeholder content */}
      <div className="bg-gray-50 rounded-lg p-12 text-center">
        <p className="text-2xl font-bold text-body-text mb-4">
          Full race schedule will be loaded from the Ergast API
        </p>
        <p className="text-body-text">
          Coming in Phase 3: API Integration
        </p>
      </div>
    </div>
  )
}
