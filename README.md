# Circuit - F1 Dashboard

> Experience the pinnacle of motorsport. Follow the Latest World Championship live with real-time race data and exclusive insights.

## 🏎️ Project Overview

Circuit is a modern F1 dashboard application built with Next.js, featuring:
- **Real-time race data** from Ergast F1 API and OpenF1
- **Driver & team standings** with live updates
- **Latest motorsport news** curated from multiple sources
- **AI Mechanic** - An intelligent chatbot powered by Google Gemini that answers all F1 questions
- **Clean, racing-inspired design** with red/black/white color scheme

## 🛠️ Tech Stack

- **Frontend**: Next.js 14 (React framework) with App Router
- **Styling**: Tailwind CSS (utility-first CSS framework)
- **Backend**: Next.js API Routes (serverless functions)
- **Database**: Supabase (PostgreSQL)
- **AI/LLM**: Google Gemini (chatbot + embeddings)
- **APIs**: 
  - Ergast F1 API (historical data, standings, schedule)
  - OpenF1 API (supplementary race data)
  - NewsAPI (motorsport news)
- **Deployment**: Vercel

## 📁 Project Structure

```
circuit/
├── app/                        # Next.js App Router
│   ├── page.js                 # Homepage (/)
│   ├── layout.js               # Root layout with nav
│   ├── globals.css             # Global styles
│   ├── drivers/
│   │   └── page.js             # /drivers page
│   ├── teams/
│   │   └── page.js             # /teams page
│   ├── schedule/
│   │   └── page.js             # /schedule page
│   ├── news/
│   │   └── page.js             # /news page
│   ├── ai-mechanic/
│   │   └── page.js             # /ai-mechanic chatbot page
│   └── api/                    # Backend API routes
│       ├── races/
│       ├── drivers/
│       └── chat/
├── components/                 # Reusable UI components
├── lib/                        # Utility functions & API clients
├── public/                     # Static assets
├── .env.example                # Environment variables template
├── .gitignore                  # Git ignore rules
├── package.json                # Dependencies
├── tailwind.config.js          # Tailwind configuration
└── README.md                   # This file
```

## 🚀 Getting Started

### Prerequisites

- Node.js 18+ installed
- Git installed
- A GitHub account
- VSCode (recommended)

### Installation

1. **Clone the repository:**
```bash
git clone https://github.com/yourusername/circuit.git
cd circuit
```

2. **Install dependencies:**
```bash
npm install
```

3. **Set up environment variables:**
```bash
# Copy the example env file
cp .env.example .env.local

# Edit .env.local and add your API keys
```

4. **Run the development server:**
```bash
npm run dev
```

5. **Open your browser:**
Navigate to [http://localhost:3000](http://localhost:3000)

## 🔑 API Keys Setup

You'll need to create accounts and get API keys for:

### 1. Supabase (Database)
- Go to [supabase.com](https://supabase.com)
- Create a new project
- Get your URL and anon key from Settings → API
- Add to `.env.local`

### 2. Google Gemini (AI)
- Go to [Google AI Studio](https://makersuite.google.com/app/apikey)
- Create an API key
- Add to `.env.local`

### 3. NewsAPI (News)
- Go to [newsapi.org](https://newsapi.org/register)
- Sign up for free account
- Get your API key
- Add to `.env.local`

### 4. Ergast & OpenF1 (Free - No keys needed!)
- These APIs are completely open
- No registration required

## 📚 Learning Path

This project is structured as a learning experience. Here's the development phases:

### ✅ Phase 1: Setup & Foundation (Complete)
- [x] Project initialization
- [x] Next.js setup with Tailwind CSS
- [x] Basic routing structure
- [x] Navigation bar
- [x] Homepage hero section

### 🔄 Phase 2: Static Pages & Design (In Progress)
- [ ] Refine homepage design
- [ ] Create reusable components
- [ ] Polish navigation
- [ ] Add responsive design

### 📅 Phase 3: API Integration (Coming Soon)
- [ ] Fetch race schedule from Ergast
- [ ] Display driver standings
- [ ] Show constructor standings
- [ ] Create race detail pages

### 📰 Phase 4: News System (Coming Soon)
- [ ] Set up Supabase database
- [ ] Fetch news from NewsAPI
- [ ] Store news with embeddings
- [ ] Display news feed

### 🤖 Phase 5: AI Chatbot (Coming Soon)
- [ ] Implement Gemini API integration
- [ ] Create chat interface
- [ ] Add RAG (news context)
- [ ] Safety guardrails

### 🚀 Phase 6: Polish & Deploy (Coming Soon)
- [ ] Error handling
- [ ] Loading states
- [ ] Performance optimization
- [ ] Deploy to Vercel

## 🎨 Design System

### Colors
- **Racing Red**: `#DC2626` - Primary brand color
- **Deep Black**: `#000000` - Text and backgrounds
- **Pure White**: `#FFFFFF` - Backgrounds
- **Body Text**: `#4B5563` - Secondary text

### Typography
- **Headings**: System sans-serif, font-black, italic, tracking-tighter
- **Body**: System sans-serif, standard weight
- **Code**: System monospace

## 🤝 Contributing

This is a learning project! Feel free to:
- Ask questions in issues
- Suggest improvements
- Share what you learned

## 📝 Git Workflow

We follow a simple Git workflow:

1. **Commit after each feature**
2. **Use descriptive commit messages**: `feat: add driver standings page`
3. **Push to GitHub regularly** to back up work

### Commit Message Format
```
feat: add new feature
fix: bug fix
docs: documentation changes
style: formatting, missing semi-colons, etc.
refactor: code refactoring
test: adding tests
chore: updating build tasks, etc.
```

## 📖 Resources

### Learning Materials
- [Next.js Documentation](https://nextjs.org/docs)
- [React Documentation](https://react.dev)
- [Tailwind CSS Documentation](https://tailwindcss.com/docs)
- [Ergast F1 API Documentation](http://ergast.com/mrd/)
- [Google Gemini API Documentation](https://ai.google.dev/docs)

### Inspiration
- [Box Box Club App](https://boxbox.club/) - Design inspiration
- [Formula 1 Official Site](https://www.formula1.com/) - Content reference

## 🐛 Troubleshooting

### Common Issues

**Port 3000 already in use:**
```bash
# Kill the process using port 3000
# Windows:
npx kill-port 3000

# Mac/Linux:
lsof -ti:3000 | xargs kill
```

**Node modules issues:**
```bash
# Delete node_modules and reinstall
rm -rf node_modules
npm install
```

**Environment variables not loading:**
- Make sure your `.env.local` file exists
- Restart the dev server after changing env vars
- Check for typos in variable names

## 📄 License

This is a learning project - feel free to use it however you like!

## 🎯 Project Goals

1. **Learn full-stack development** with Next.js
2. **Understand API integration** (REST APIs)
3. **Master database operations** with Supabase
4. **Implement AI features** with LLMs
5. **Deploy a production-ready app** on Vercel

---

**Built with ❤️ by a motorsport enthusiast learning web development**
