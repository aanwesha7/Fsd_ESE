# AI-Based Employee Performance Analytics & Recommendation System

## 📌 Project Overview
A complete MERN stack application for managing employees and utilizing AI to generate performance insights, promotion recommendations, and department rankings.

## 📁 Folder Structure
```
ESE_finalday/
├── client/                 # React Frontend (Vite + Tailwind CSS)
│   ├── src/
│   │   ├── components/     # Reusable UI components
│   │   ├── context/        # React Context (Auth)
│   │   ├── pages/          # App Pages (Dashboard, Employees, AI Insights)
│   │   └── App.jsx
│   └── package.json
├── server/                 # Node.js/Express Backend
│   ├── config/             # DB Configuration
│   ├── controllers/        # Business Logic (Auth, Employees, AI)
│   ├── middleware/         # Auth & Error middlewares
│   ├── models/             # Mongoose Schemas
│   ├── routes/             # API Endpoints
│   ├── scripts/            # Dummy Data Seed Scripts
│   ├── index.js            # Entry point
│   └── package.json
├── render.yaml             # Render Deployment Configuration
└── README.md
```

## 🚀 Installation & Setup

1. **Install Dependencies**
   Open your terminal in the root folder (`ESE_finalday/`) and run these commands:
   ```bash
   cd server && npm install
   cd ../client && npm install
   ```

2. **Database & API Keys**
   The `.env` file is already created inside the `server/` directory with your MongoDB Atlas and OpenRouter API keys.

3. **Generate Dummy Data (Optional)**
   To quickly test the app, you can seed the database with sample employees:
   ```bash
   cd server
   npm run seed
   ```

4. **Run the Application Locally**
   You need two terminal windows:
   
   **Terminal 1 (Backend):**
   ```bash
   cd server
   npm run dev
   ```
   
   **Terminal 2 (Frontend):**
   ```bash
   cd client
   npm run dev
   ```

## ☁️ Render Deployment Steps

Since this project contains a `render.yaml` file, deployment is highly automated!

**Manual Tasks you MUST do on Render:**
1. Push this entire project folder to a new **GitHub Repository**.
2. Go to [Render Dashboard](https://dashboard.render.com/).
3. Click **New** -> **Blueprints**.
4. Connect your GitHub repository.
5. Render will automatically detect the `render.yaml` and configure both the frontend and backend.
6. **CRITICAL STEP**: After creation, go to the `hr-analytics-api` Web Service settings in Render, click on **Environment**, and manually add these two Environment Variables:
   - `MONGO_URI`: `your_mongodb_connection_string_here`
   - `OPENROUTER_API_KEY`: `your_openrouter_api_key_here`

## ✅ Final Exam Submission Checklist
- [x] MVC architecture implemented
- [x] JWT Authentication working
- [x] Mongoose Models & Validation
- [x] AI API integrated successfully
- [x] React Dashboard & charts working
- [x] Render deployment files ready
- [x] API collection provided for testing
