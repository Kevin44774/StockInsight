
# Market Intelligence System

A comprehensive full-stack financial portfolio management application that combines real-time Twitter/X sentiment analysis with portfolio analytics and performance tracking.

## 🌟 Overview

This system implements a dual-purpose solution:
1. **Market Intelligence Engine**: Real-time Twitter/X data collection and sentiment analysis for Indian stock markets
2. **Portfolio Management Dashboard**: Interactive web interface for portfolio analytics and financial insights

## 🏗️ Architecture

### Frontend (React + TypeScript)
- **Framework**: React 18 with TypeScript and Vite
- **UI Library**: Shadcn/ui components built on Radix UI with Tailwind CSS
- **Routing**: Wouter for client-side navigation
- **State Management**: TanStack Query for server state management
- **Visualization**: Recharts for financial charts and equity curves

### Backend (Express + TypeScript)
- **Server**: Express.js with TypeScript in ES module mode
- **API Design**: RESTful APIs serving portfolio data and blog content
- **Storage**: In-memory storage with clean interface for database integration
- **Development**: Hot module replacement with Vite integration

### Market Intelligence Engine (Python)
- **Data Collection**: Async web scraping with rate limiting and anti-detection
- **NLP Processing**: Custom sentiment analysis for Indian financial markets
- **Signal Generation**: Multi-factor scoring algorithm for trading signals
- **Storage**: Parquet format with JSON metadata for efficient data handling

## 🚀 Local Setup Instructions

### Prerequisites
- Node.js (v18 or higher)
- Python 3.11+
- uv (Python package manager)

### 1. Install Dependencies

#### Node.js Dependencies
```bash
npm install
```

#### Python Dependencies (for Market Intelligence)
```bash
uv sync
```

### 2. Start Development Server

#### Option A: Full Application (Recommended)
```bash
npm run dev
```
This starts both the Express server (port 5000) and Vite dev server with hot reload.

#### Option B: Individual Components
```bash
# Backend only
npm run dev

# Build for production
npm run build
npm start
```

### 3. Run Market Intelligence System (Optional)
```bash
# Run sentiment analysis and signal generation
uv run python market_intelligence_system.py
```

## 📊 Features

### Web Application
- **Portfolio Analytics**: Trailing returns analysis and performance metrics
- **Equity Curve Visualization**: Interactive charts showing portfolio performance
- **Blog System**: Financial content management and display
- **Responsive Design**: Mobile and desktop optimized interface

### Market Intelligence Engine
- **Real-time Data Collection**: 2000+ tweets from #nifty50, #sensex, #intraday, #banknifty
- **Sentiment Analysis**: Market-specific NLP with custom lexicon
- **Trading Signals**: BULLISH/BEARISH/NEUTRAL with confidence scoring
- **Performance Analytics**: Comprehensive dashboard with visualizations

## 🛠️ Technology Stack

### Frontend
- React 18 + TypeScript
- Vite (build tool)
- Tailwind CSS + Shadcn/ui
- Recharts for data visualization
- Wouter for routing

### Backend
- Express.js + TypeScript
- Drizzle ORM (configured for PostgreSQL)
- Session management ready
- RESTful API design

### Data Science
- Python 3.11 with async/await
- Pandas + PyArrow for data processing
- Scikit-learn for ML pipeline
- NLTK for natural language processing
- Matplotlib + Plotly for visualization

## 📁 Project Structure

```
├── client/              # React frontend application
│   ├── src/
│   │   ├── components/  # Reusable UI components
│   │   ├── pages/       # Application pages
│   │   └── lib/         # Utility functions
├── server/              # Express backend
│   ├── index.ts         # Main server file
│   ├── routes.ts        # API routes
│   └── storage.ts       # Data storage layer
├── shared/              # Shared TypeScript types
├── market_data/         # Generated market intelligence data
├── visualizations/      # Generated charts and dashboards
├── *.py                # Market intelligence Python scripts
└── *.md                # Documentation
```

## 🔧 Development Commands

```bash
# Development
npm run dev              # Start development server
npm run check            # TypeScript type checking
npm run build            # Build for production
npm start                # Start production server

# Database (when configured)
npm run db:push          # Push schema changes

# Market Intelligence
python market_intelligence_system.py  # Run analysis
```

## 📈 Market Intelligence Results

The system generates comprehensive trading signals for Indian markets:

- **NIFTY50**: Real-time sentiment analysis and signal generation
- **SENSEX**: Market mood tracking with confidence scoring
- **INTRADAY**: Short-term trading signal recommendations
- **BANKNIFTY**: Banking sector specific analysis

### Output Files
- `market_data/tweets_*.parquet`: Tweet data in efficient columnar format
- `market_data/latest_signals.json`: Current trading signals with metadata
- `visualizations/market_intelligence_dashboard.png`: Analytics dashboard
- `market_intelligence.log`: Detailed execution logs

## 🔐 Configuration

### Environment Variables
The application is designed to work out of the box. For production deployment:

- Database connection strings (when implementing PostgreSQL)
- API keys for external services
- Session secrets for authentication

### Database Setup (Optional)
The application includes Drizzle ORM configuration for PostgreSQL but currently uses in-memory storage for development.

## 🌍 Deployment

- Port 5000 configured for web access
- Build scripts ready for production
- Static asset serving configured
- Environment-specific configurations

## 🤝 Contributing

1. Follow the existing code patterns and TypeScript strict mode
2. Use the established component structure in `client/src/components/`
3. Maintain API consistency in `server/routes.ts`
4. Add proper error handling and logging

## 📚 API Endpoints

### Portfolio Data
- `GET /api/portfolio-returns` - Portfolio performance metrics
- `GET /api/equity-data` - Historical equity curve data
- `GET /api/blog-posts` - Financial blog content

### Market Intelligence
Generated data available in `market_data/` directory:
- Trading signals with confidence intervals
- Sentiment analysis results
- Performance metrics and visualizations

## 🎯 Business Value

- **Real-time Market Intelligence**: Live sentiment tracking for informed decisions
- **Portfolio Analytics**: Comprehensive performance analysis and reporting
- **Risk Management**: Confidence-based signal generation
- **Scalable Architecture**: Ready for production deployment and feature expansion

---

Built with ❤️ for modern financial analytics and market intelligence.
