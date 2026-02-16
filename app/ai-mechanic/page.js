/**
 * AI MECHANIC PAGE (/ai-mechanic)
 * This is your AI chatbot page - the "AI Mechanic" that answers F1/motorsport questions.
 * We'll implement the full chatbot with Gemini API in Phase 5.
 */

export default function AIMechanicPage() {
  return (
    <div className="max-w-4xl mx-auto py-16 px-4">
      <h1 className="text-6xl font-black italic tracking-tighter mb-4">
        AI <span className="text-racing-red">MECHANIC</span>
      </h1>
      <p className="text-xl text-body-text mb-12">
        Your intelligent F1 expert. Ask me anything about Formula 1 and motorsport.
      </p>
      
      {/* Chatbot interface placeholder */}
      <div className="card p-8">
        {/* Chat messages area */}
        <div className="h-96 bg-gray-50 rounded-lg p-6 mb-4 overflow-y-auto">
          <div className="flex items-start space-x-3 mb-4">
            <div className="w-8 h-8 bg-racing-red rounded-full flex items-center justify-center text-white text-xs font-bold">
              AI
            </div>
            <div className="flex-1">
              <div className="bg-white border border-gray-200 rounded-lg p-4">
                <p className="text-sm">
                  Hello! I'm your AI Mechanic. I can answer questions about Formula 1, 
                  drivers, teams, race history, and motorsport in general. What would you like to know?
                </p>
              </div>
            </div>
          </div>
        </div>
        
        {/* Input area */}
        <div className="flex space-x-3">
          <input
            type="text"
            placeholder="Ask about F1, drivers, teams, races..."
            disabled
            className="flex-1 px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-racing-red"
          />
          <button
            disabled
            className="bg-racing-red text-white px-6 py-3 rounded-lg font-bold hover:bg-red-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
          >
            Send
          </button>
        </div>
        
        <p className="text-sm text-body-text text-center mt-4">
          Chatbot functionality coming in Phase 5: AI Integration
        </p>
      </div>
    </div>
  )
}
