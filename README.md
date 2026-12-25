# 🤖 Interview Preparation AI

An AI-powered Interview Preparation Assistant designed to help students and job seekers prepare for technical, HR, behavioral, coding, and group discussion interviews.

## ✨ Features

- **Multiple Interview Categories:** Technical, HR, Behavioral, Coding, and Group Discussion.
- **AI-Powered Answers:** Get detailed, structured, and interview-oriented responses.
- **Interactive Chat Interface:** Ask follow-up questions and practice through conversations.
- **Topic Suggestions:** Explore common interview topics in each category.
- **Markdown Rendering:** Well-formatted answers with headings, lists, tables, and code blocks.
- **New Chat:** Start a fresh interview preparation session anytime.

## 🛠️ Tech Stack

**Frontend:** React.js, Vite, CSS, React Markdown, Remark GFM

**Backend:** Python, FastAPI

**AI Integration:** LangChain, Groq LLM

## 📁 Project Structure

```text
Interview-Preparation-Bot/
│
├── backend/
│   ├── app.py
│   ├── requirements.txt
│   └── .env
│
├── frontend/
│   ├── src/
│   ├── public/
│   ├── package.json
│   └── vite.config.js
│
├── README.md
└── .gitignore
```

## 🚀 Installation & Setup

### 1. Clone Repository

```bash
git clone YOUR_REPOSITORY_URL
cd Interview-Preparation-Bot
```

### 2. Backend Setup

```bash
python -m venv venv
```

Activate environment:

```powershell
.\venv\Scripts\Activate.ps1
```

Install dependencies:

```bash
pip install -r backend/requirements.txt
```

Create `backend/.env` and add:

```env
GROQ_API_KEY=your_groq_api_key
```

Run backend:

```bash
uvicorn backend.app:app --reload
```

Backend runs at: `http://127.0.0.1:8000`

API documentation: `http://127.0.0.1:8000/docs`

### 3. Frontend Setup

Open another terminal:

```bash
cd frontend
npm install
npm run dev
```

Frontend runs at the local URL provided by Vite.

## 🎯 Purpose

The goal of this project is to make interview preparation easier and more interactive using Generative AI, helping candidates improve their technical knowledge, communication skills, and interview confidence.

---

**Developed as an AI-powered Interview Preparation Project.**