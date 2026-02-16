import './globals.css'

/**
 * ROOT LAYOUT
 * This component wraps your entire application.
 * Think of it as the "shell" that appears on every page.
 * 
 * In Next.js, layout.js files define shared UI that wraps pages.
 * This root layout includes:
 * - HTML structure
 * - Global CSS import
 * - Navigation bar (will be added as a component)
 * - Any other shared elements
 */

export const metadata = {
  title: 'Circuit - F1 Dashboard',
  description: 'Experience the pinnacle of motorsport. Follow the Latest World Championship live with real-time race data and exclusive insights.',
}

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        {/* Navigation will go here */}
        <nav className="bg-deep-black text-pure-white py-4 px-8">
          <div className="max-w-7xl mx-auto flex items-center justify-between">
            {/* Logo */}
            <div className="flex items-center space-x-8">
              <h1 className="text-2xl font-black italic tracking-tighter">
                <span className="text-racing-red">CIR</span>
                <span className="text-pure-white">CUIT</span>
              </h1>
              
              {/* Navigation Links */}
              <div className="hidden md:flex space-x-6">
                <a href="/" className="hover:text-racing-red transition-colors duration-200 uppercase font-bold text-sm">
                  Home
                </a>
                <a href="/news" className="hover:text-racing-red transition-colors duration-200 uppercase font-bold text-sm">
                  News
                </a>
                <a href="/drivers" className="hover:text-racing-red transition-colors duration-200 uppercase font-bold text-sm">
                  Drivers
                </a>
                <a href="/teams" className="hover:text-racing-red transition-colors duration-200 uppercase font-bold text-sm">
                  Teams
                </a>
                <a href="/schedule" className="hover:text-racing-red transition-colors duration-200 uppercase font-bold text-sm">
                  Schedule
                </a>
              </div>
            </div>
            
            {/* Right side buttons */}
            <div className="flex items-center space-x-4">
              <a href="/ai-mechanic" className="border border-pure-white px-4 py-2 text-sm font-bold uppercase hover:bg-pure-white hover:text-deep-black transition-all duration-200">
                AI Mechanic
              </a>
              <button className="bg-racing-red px-4 py-2 text-sm font-bold uppercase hover:bg-red-700 transition-colors duration-200">
                Watch Live
              </button>
            </div>
          </div>
        </nav>
        
        {/* Main content area - this is where page content will be rendered */}
        <main>
          {children}
        </main>
        
        {/* Footer can go here eventually */}
      </body>
    </html>
  )
}
