# Circuit - F1 Dashboard

> Experience the pinnacle of motorsport. Follow the Latest World Championship live with real-time race data and exclusive insights.

## Project Overview

Circuit is a modern F1 dashboard application built with Next.js, featuring:
- **Real-time race data** from Ergast F1 API and OpenF1
- **Driver & team standings** with live updates
- **Latest motorsport news** curated from multiple sources
- **AI Mechanic** - An intelligent chatbot powered by Google Gemini that answers all F1 questions
- **Clean, racing-inspired design** with red/black/white color scheme

## Tech Stack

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

## Project Structure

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


