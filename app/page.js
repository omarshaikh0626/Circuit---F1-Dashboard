/**
 * HOMEPAGE (/)
 * This is the main landing page users see when they visit your site.
 * 
 * In Next.js App Router, page.js files are the actual pages.
 * The URL is determined by the folder structure:
 * - app/page.js = "/"
 * - app/drivers/page.js = "/drivers"
 * - app/teams/page.js = "/teams"
 */

export default function Home() {
  return (
    <div>
      {/* Hero Section - matches your Figma design */}
      <section className="relative h-screen flex items-center justify-center bg-gradient-to-br from-gray-100 to-gray-200">
        {/* Background pattern - you can replace this with an actual F1 car image later */}
        <div className="absolute inset-0 opacity-5">
          <div className="absolute inset-0" style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23000000' fill-opacity='1'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
          }} />
        </div>
        
        {/* Main Hero Content */}
        <div className="relative z-10 text-center px-4">
          <h1 className="text-7xl md:text-9xl font-black italic tracking-tighter mb-4">
            THE <span className="text-racing-red">FASTEST</span>
          </h1>
          <h1 className="text-7xl md:text-9xl font-black italic tracking-tighter text-racing-red mb-8">
            EVOLUTION
          </h1>
          
          <p className="text-xl md:text-2xl text-body-text max-w-3xl mx-auto mb-12">
            Experience the pinnacle of motorsport. Follow the 2026 World
            Championship live with real-time race data and exclusive insights.
          </p>
          
          {/* Scroll indicator */}
          <div className="flex flex-col items-center animate-bounce">
            <div className="w-1 h-16 bg-racing-red mb-2"></div>
            <p className="text-sm font-bold uppercase tracking-wider">Scroll to Discover</p>
            <svg className="w-6 h-6 mt-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
            </svg>
          </div>
        </div>
      </section>
      
      {/* Upcoming Races Section - placeholder for now */}
      <section className="max-w-7xl mx-auto py-16 px-4">
        <h2 className="text-4xl font-black italic tracking-tighter mb-8">
          <span className="text-racing-red">UPCOMING</span> RACES
        </h2>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {/* Placeholder race cards - we'll make these dynamic later */}
          <div className="card p-6">
            <div className="text-sm font-bold text-racing-red mb-2">ROUND 1</div>
            <h3 className="text-2xl font-black italic mb-2">BAHRAIN GP</h3>
            <p className="text-body-text text-sm mb-4">Bahrain International Circuit</p>
            <div className="flex items-center justify-between">
              <span className="text-sm font-bold">MAR 2, 2026</span>
              <button className="text-sm font-bold text-racing-red hover:underline">
                RACE DETAILS →
              </button>
            </div>
          </div>
          
          <div className="card p-6">
            <div className="text-sm font-bold text-racing-red mb-2">ROUND 2</div>
            <h3 className="text-2xl font-black italic mb-2">SAUDI ARABIAN GP</h3>
            <p className="text-body-text text-sm mb-4">Jeddah Corniche Circuit</p>
            <div className="flex items-center justify-between">
              <span className="text-sm font-bold">MAR 9, 2026</span>
              <button className="text-sm font-bold text-racing-red hover:underline">
                RACE DETAILS →
              </button>
            </div>
          </div>
          
          <div className="card p-6">
            <div className="text-sm font-bold text-racing-red mb-2">ROUND 3</div>
            <h3 className="text-2xl font-black italic mb-2">AUSTRALIAN GP</h3>
            <p className="text-body-text text-sm mb-4">Albert Park Circuit</p>
            <div className="flex items-center justify-between">
              <span className="text-sm font-bold">MAR 23, 2026</span>
              <button className="text-sm font-bold text-racing-red hover:underline">
                RACE DETAILS →
              </button>
            </div>
          </div>
        </div>
      </section>
      
      {/* Latest News Section - placeholder */}
      <section className="bg-gray-50 py-16 px-4">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-4xl font-black italic tracking-tighter mb-8">
            LATEST <span className="text-racing-red">NEWS</span>
          </h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="card p-6">
              <div className="text-sm text-body-text mb-2">2 hours ago</div>
              <h3 className="text-xl font-bold mb-2">
                Red Bull unveils 2026 challenger with revolutionary design
              </h3>
              <p className="text-body-text mb-4">
                The team has revealed significant changes to their aerodynamic package ahead of the new season...
              </p>
              <button className="text-sm font-bold text-racing-red hover:underline">
                READ MORE →
              </button>
            </div>
            
            <div className="card p-6">
              <div className="text-sm text-body-text mb-2">5 hours ago</div>
              <h3 className="text-xl font-bold mb-2">
                Hamilton targets eighth championship in Ferrari debut
              </h3>
              <p className="text-body-text mb-4">
                The seven-time champion is confident about his prospects with the Italian team...
              </p>
              <button className="text-sm font-bold text-racing-red hover:underline">
                READ MORE →
              </button>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
