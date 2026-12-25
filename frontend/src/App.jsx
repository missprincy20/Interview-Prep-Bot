import { useState } from "react";
import "./App.css";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";

// Markdown formatting
const formatMarkdown = (content) => {
  return String(content ?? "")
    .replace(/\\\|/g, "|")
    .replace(/\\?<br\s*\/?>/gi, " · ")
    .replace(/\n{3,}/g, "\n\n");
};

const API_BASE_URL =
  import.meta.env.VITE_API_BASE_URL || "http://127.0.0.1:8000";

// Interview Categories
const interviewCategories = [
  {
    id: "technical",
    name: "Technical",
    icon: "💻",
    description: "Prepare for technical interview questions.",
    topics: ["OOPS", "DBMS", "Operating System", "Networking"],
  },
  {
    id: "hr",
    name: "HR",
    icon: "👔",
    description: "Prepare for common HR interview questions.",
    topics: [
      "Tell Me About Yourself",
      "Strengths & Weaknesses",
      "Why Should We Hire You?",
      "Career Goals",
    ],
  },
  {
    id: "behavioral",
    name: "Behavioral",
    icon: "🧠",
    description: "Practice behavioral and situational interview questions.",
    topics: [
      "Leadership",
      "Teamwork",
      "Conflict Resolution",
      "Problem Solving",
    ],
  },
  {
    id: "coding",
    name: "Coding",
    icon: "⌨️",
    description: "Practice coding and programming interview questions.",
    topics: ["Arrays", "Strings", "Linked List", "Algorithms"],
  },
  {
    id: "group-discussion",
    name: "Group Discussion",
    icon: "👥",
    description: "Practice group discussion topics and communication.",
    topics: [
      "Technology",
      "Education",
      "AI & Future",
      "Current Affairs",
    ],
  },
];

function App() {
  const [question, setQuestion] = useState("");
  const [messages, setMessages] = useState([]);
  const [loading, setLoading] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState(null);

  const activeCategory = interviewCategories.find(
    (category) => category.id === selectedCategory
  );

  // Ask Question
  const askQuestion = async () => {
    if (!question.trim() || loading) return;

    const userQuestion = question.trim();
    const categoryToSend = selectedCategory || "technical";

    setMessages((prev) => [
      ...prev,
      {
        role: "user",
        content: userQuestion,
      },
    ]);

    setQuestion("");
    setLoading(true);

    try {
      const response = await fetch(`${API_BASE_URL}/ask`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          question: userQuestion,
          category: categoryToSend,
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.detail || "Something went wrong.");
      }

      setMessages((prev) => [
        ...prev,
        {
          role: "assistant",
          content: data.answer,
        },
      ]);
    } catch (error) {
      setMessages((prev) => [
        ...prev,
        {
          role: "assistant",
          content: `Sorry, something went wrong.\n\n${error.message}`,
          error: true,
        },
      ]);
    } finally {
      setLoading(false);
    }
  };

  // Enter Key
  const handleKeyDown = (e) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      askQuestion();
    }
  };

  // New Chat
  const newChat = () => {
    setMessages([]);
    setQuestion("");
    setSelectedCategory(null);
  };

  // Home Suggestions
  const suggestionQuestions = [
    "Explain OOP concepts for an interview.",
    "What are your strengths and weaknesses?",
    "Tell me about yourself for a technical interview.",
    "Explain the difference between list and tuple in Python.",
  ];

  return (
    <div className="app">

      {/* Sidebar */}
      <aside className="sidebar">

        <div className="sidebar-top">

          <div className="brand">
            <div className="brand-icon">AI</div>
            <span>Interview Prep</span>
          </div>

          <button className="new-chat-btn" onClick={newChat}>
            <span className="plus-icon">+</span>
            New chat
          </button>

        </div>

        {/* Categories */}
        <div className="category-section">

          <div className="category-section-title">
            INTERVIEW CATEGORIES
          </div>

          <div className="category-list">

            {interviewCategories.map((category) => (
              <button
                key={category.id}
                className={`category-item ${
                  selectedCategory === category.id ? "active" : ""
                }`}
                onClick={() => {
                  setSelectedCategory(category.id);
                  setMessages([]);
                  setQuestion("");
                }}
              >
                <span className="category-icon">
                  {category.icon}
                </span>

                <span className="category-name">
                  {category.name}
                </span>
              </button>
            ))}

          </div>

        </div>

        {/* Chat History */}
        <div className="sidebar-section">

          <div className="section-title">
            Your chats
          </div>

          {messages.length > 0 ? (

            <button className="history-item">
              <span>◌</span>

              <span className="history-text">
                {messages.find((m) => m.role === "user")?.content ||
                  "Interview preparation"}
              </span>
            </button>

          ) : (

            <div className="empty-history">
              No conversations yet
            </div>

          )}

        </div>

        {/* Sidebar Footer */}
        <div className="sidebar-bottom">

          <div className="sidebar-info">

            <div className="mini-ai">AI</div>

            <div>
              <strong>Interview Prep AI</strong>
              <span>LangChain + Groq</span>
            </div>

          </div>

        </div>

      </aside>

      {/* Main Chat */}
      <main className="chat-area">

        {/* Header */}
        <header className="chat-header">

          <div className="mobile-brand">
            <div className="brand-icon">AI</div>
            <span>Interview Prep</span>
          </div>

          <div className="model-selector">
            <span>Interview Prep AI</span>
            <span className="chevron">⌄</span>
          </div>

          <button className="header-new-chat" onClick={newChat}>
            <span>＋</span>
            New chat
          </button>

        </header>

        {/* Messages Container */}
        <div className="messages-container">

          {messages.length > 0 ? (

            /* Conversation Page */
            <div className="conversation">

              {messages.map((message, index) => (

                <div
                  className={`message-row ${message.role}`}
                  key={index}
                >

                  {message.role === "assistant" && (
                    <div className="message-avatar">
                      AI
                    </div>
                  )}

                  <div
                    className={`message-content ${
                      message.error ? "message-error" : ""
                    }`}
                  >

                    <div className="message-role">
                      {message.role === "user"
                        ? "You"
                        : "Interview Prep AI"}
                    </div>

                    <div className="message-text">

                      {message.role === "assistant" ? (

                        <ReactMarkdown remarkPlugins={[remarkGfm]}>
                          {formatMarkdown(message.content)}
                        </ReactMarkdown>

                      ) : (

                        message.content

                      )}

                    </div>

                  </div>

                </div>

              ))}

              {/* Loading Indicator */}
              {loading && (

                <div className="message-row assistant">

                  <div className="message-avatar">
                    AI
                  </div>

                  <div className="message-content">

                    <div className="message-role">
                      Interview Prep AI
                    </div>

                    <div className="typing-indicator">
                      <span></span>
                      <span></span>
                      <span></span>
                    </div>

                  </div>

                </div>

              )}

            </div>

          ) : selectedCategory && activeCategory ? (

            /* Category Page */
            <div className="category-page">

              <div className="category-header">

                <div className="category-page-icon">
                  {activeCategory.icon}
                </div>

                <h1>
                  {activeCategory.name} Interview
                </h1>

                <p>
                  {activeCategory.description}
                </p>

              </div>

              <div className="category-topics">

                {activeCategory.topics.map((topic) => (

                  <button
                    key={topic}
                    className="topic-card"
                    onClick={() => setQuestion(topic)}
                  >

                    <span>{topic}</span>

                    <span className="topic-arrow">
                      →
                    </span>

                  </button>

                ))}

              </div>

            </div>

          ) : (

            /* Home Page */
            <div className="welcome-screen">

              <h1>
                How can I help you prepare?
              </h1>

              <p>
                Ask me anything about technical interviews,
                HR questions, programming concepts, or career preparation.
              </p>

              <div className="suggestions">

                {suggestionQuestions.map((item, index) => (

                  <button
                    key={index}
                    className="suggestion-card"
                    onClick={() => setQuestion(item)}
                  >

                    <span>{item}</span>

                    <span className="suggestion-arrow">
                      →
                    </span>

                  </button>

                ))}

              </div>

            </div>

          )}

        </div>

        {/* Bottom Input - No Upload Button */}
        <div className="input-wrapper">

          <div className="input-box">

            <textarea
              value={question}
              onChange={(e) => setQuestion(e.target.value)}
              onKeyDown={handleKeyDown}
              placeholder="Message Interview Prep AI..."
              rows="1"
            />

            <div className="input-toolbar">

              <div className="input-tools">
                <span>
                  Technical & HR Interview Assistant
                </span>
              </div>

              <button
                className={`send-btn ${
                  question.trim() && !loading ? "active" : ""
                }`}
                onClick={askQuestion}
                disabled={!question.trim() || loading}
                title="Send message"
              >
                ↑
              </button>

            </div>

          </div>

          <div className="input-disclaimer">
            Interview Prep AI can make mistakes. Check important information.
          </div>

        </div>

      </main>

    </div>
  );
}

export default App;
