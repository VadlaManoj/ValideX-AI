# ValideX AI - From Idea to Investment

🚀 **ValideX AI** is a comprehensive AI-powered platform for entrepreneurs to validate startup ideas, build professional profiles, find the perfect team, and connect with investors.

## 🎯 Platform Overview

Instead of using multiple platforms (LinkedIn, GitHub, Pitch Deck tools, AngelList), **ValideX** provides one unified AI operating system for the entire startup journey.

### 🗺️ Roadmap

#### **Phase 1 - ValideX Validate** ✅
AI-powered startup idea validation and market analysis
- 💡 Idea analysis and feasibility scoring
- 🔍 Competitor research
- 📈 Market analysis and sizing
- 👥 Target audience identification
- 💰 Business model analysis
- 🛠 MVP roadmap generation
- ⚙️ Tech stack recommendations
- 🎤 Pitch deck generation
- ⭐ Startup validation score

#### **Phase 2 - ValideX Profile** ✅
Unified professional identity for founders
- 📋 Connect: LinkedIn, GitHub, LeetCode, Kaggle, HackerRank, Portfolio
- 🤖 AI-generated professional summary
- 📊 Skill analysis and gap recommendations
- 📄 Auto-generated resume
- 🌐 AI-powered portfolio website
- 📈 Career readiness score

#### **Phase 3 - ValideX Team** 🔄
Find co-founders and perfect team members
- 🎯 AI-powered team matching
- 👥 Skill, experience, and cultural fit analysis
- 📍 Location and availability filtering
- 🤝 Team chemistry prediction

#### **Phase 4 - ValideX Invest** 🔄
Connect with investors and funding opportunities
- 📊 Startup evaluation and readiness scoring
- 💼 Investor matching
- 🎯 Incubator and accelerator recommendations
- 📈 Pitch deck improvement suggestions

## 🏗️ Tech Stack

### Frontend
- React.js 18+
- Vite
- Tailwind CSS
- Lucide Icons
- React Router

### Backend
- Node.js + Express.js
- UUID for ID generation
- Axios for HTTP requests
- CORS & Helmet for security

### AI/ML
- OpenAI GPT-4 (ready for integration)
- Vector Embeddings support

## 📁 Project Structure

```
Validex-AI/
├── backend/
│   ├── src/
│   │   ├── routes/
│   │   │   ├── validate.js
│   │   │   └── profile.js
│   │   ├── controllers/
│   │   │   ├── validateController.js
│   │   │   └── profileController.js
│   │   ├── services/
│   │   │   └── aiService.js
│   │   ├── middleware/
│   │   │   └── errorHandler.js
│   │   └── index.js
│   ├── .env.example
│   └── package.json
├── frontend/
│   ├── src/
│   │   ├── pages/
│   │   │   ├── Home.jsx
│   │   │   ├── Validate.jsx
│   │   │   └── Profile.jsx
│   │   ├── components/
│   │   │   └── Navbar.jsx
│   │   ├── services/
│   │   │   └── api.js
│   │   ├── App.jsx
│   │   └── App.css
│   └── package.json
├── docker-compose.yml
└── README.md
```

## 🚀 Quick Start

### Backend Setup
```bash
cd backend
npm install
cp .env.example .env
npm run dev
```

### Frontend Setup
```bash
cd frontend
npm install
npm run dev
```

### Docker Setup
```bash
docker-compose up
```

## 📚 API Endpoints

### Validation
- `POST /api/v1/validate/idea` - Submit idea for validation
  - Body: `{ idea, industry, targetMarket }`
  - Returns: Validation ID and analysis report

- `GET /api/v1/validate/report/:id` - Get validation report
  - Returns: Detailed validation analysis

### Profile Management
- `POST /api/v1/profile` - Create founder profile
  - Body: `{ name, email, github, linkedin, leetcode, kaggle, hackerrank, portfolio }`
  - Returns: User ID and profile data

- `GET /api/v1/profile/:userId` - Get profile
  - Returns: Complete profile information

- `PUT /api/v1/profile/:userId` - Update profile
  - Body: Profile fields to update
  - Returns: Updated profile

## 🔐 Security Features

- ✅ CORS protection
- ✅ Helmet security headers
- ✅ JWT-ready authentication framework
- ✅ Environment variable management
- ✅ Input validation
- ✅ Error handling middleware

## 📊 Features

### Phase 1: Idea Validation
```javascript
POST /api/v1/validate/idea
{
  idea: "AI hostel food management app",
  industry: "HospTech",
  targetMarket: "Hostels in India"
}

Response: {
  ideaScore: 7.5/10,
  feasibility: "High",
  marketSize: "$500M - $1B",
  mvpRoadmap: [...],
  techStack: {...},
  fundingEstimate: "$500K - $2M"
}
```

### Phase 2: Profile Creation
```javascript
POST /api/v1/profile
{
  name: "Vadla Manoj",
  email: "manoj@example.com",
  github: "https://github.com/VadlaManoj",
  linkedin: "https://linkedin.com/in/manoj",
  portfolio: "https://manoj.dev"
}

Response: {
  userId: "uuid-here",
  profile: {
    careerReadinessScore: 7.5/10,
    professionalSummary: "AI-generated summary",
    skillGaps: [...]
  }
}
```

## 🎯 Next Steps

1. **Clone the repository**
   ```bash
   git clone https://github.com/VadlaManoj/ValideX-AI.git
   cd ValideX-AI
   ```

2. **Setup and run**
   - Follow Quick Start section above
   - Access frontend at `http://localhost:3000`
   - API available at `http://localhost:5000`

3. **Environment Configuration**
   - Copy `.env.example` to `.env` in backend folder
   - Add your OpenAI API key
   - Configure database connections

## 📖 Documentation

- API Documentation: See endpoints section above
- Frontend Components: Check `frontend/src` for React components
- Backend Services: Check `backend/src/services` for AI integration

## 🤝 Contributing

We welcome contributions! Please feel free to submit PRs.

## 📧 Support

For issues and questions, open a GitHub issue.

---

**ValideX AI** - From Idea to Investment 🚀
