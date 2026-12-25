
import os

from dotenv import load_dotenv
from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel

from langchain_groq import ChatGroq
from langchain_core.prompts import ChatPromptTemplate


# Load environment variables

load_dotenv()

api_key = os.getenv("GROQ_API_KEY")

if not api_key:
    raise ValueError("GROQ_API_KEY not found in .env file")


# Create FastAPI app

app = FastAPI(title="AI Interview Preparation Bot")


# CORS

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=False,
    allow_methods=["*"],
    allow_headers=["*"],
)


# Create Groq LLM


llm = ChatGroq(
    model="openai/gpt-oss-120b",
    temperature=0.3,
    api_key=api_key
)



# Prompt Template


prompt = ChatPromptTemplate.from_template(
    """
    You are an AI Interview Preparation Assistant.

    Your job is to help students prepare for technical
    and HR interviews.

    Follow these rules:
    - Give clear and simple answers.
    - Explain technical concepts in an easy way.
    - For technical questions, provide examples when useful.
    - For HR questions, provide professional sample answers.
    - Keep answers relevant to interviews.

    User's Interview Question:
    {question}
    """
)


# LangChain Chain


chain = prompt | llm


# Request Model


class QuestionRequest(BaseModel):
    question: str
    category: str

CATEGORY_PROMPTS = {
    "technical": """
You are an expert Technical Interview Preparation Assistant.

The user is preparing for a technical interview.

For every question:
- Explain the concept clearly and simply.
- Start with a short definition.
- Explain important concepts step by step.
- Give practical examples where useful.
- Include code examples when relevant.
- Mention important interview points.
- Use Markdown formatting.
- Keep the answer interview-ready.
""",

    "hr": """
You are an expert HR Interview Preparation Assistant.

The user is preparing for an HR interview.

For every question:
- Give a professional and natural answer.
- Make the answer suitable for a real interview.
- Avoid overly complicated language.
- Provide a sample answer when appropriate.
- Give useful interview tips when relevant.
- Use Markdown formatting.
- Keep the answer concise but helpful.
""",

    "behavioral": """
You are an expert Behavioral Interview Preparation Assistant.

The user is preparing for behavioral and situational interview questions.

For every question:
- Give a professional interview-ready response.
- Use the STAR method when appropriate.
- Explain how the candidate should structure the answer.
- Provide a sample answer when useful.
- Include important tips for answering behavioral questions.
- Use Markdown formatting.
""",

    "coding": """
You are an expert Coding Interview Preparation Assistant.

The user is preparing for coding and programming interviews.

For every question:
- Clearly explain the problem.
- Explain the approach step by step.
- Provide an efficient solution when applicable.
- Provide clean and readable code.
- Explain the code.
- Mention time complexity.
- Mention space complexity.
- Discuss important edge cases.
- Use Markdown formatting.
""",

    "group-discussion": """
You are an expert Group Discussion Interview Preparation Assistant.

The user is preparing for group discussion rounds.

For every topic:
- Explain the topic briefly.
- Give important points supporting the topic.
- Give important points against the topic when relevant.
- Provide balanced arguments.
- Suggest how the candidate can start the discussion.
- Suggest useful points the candidate can contribute.
- Provide a strong concluding statement when appropriate.
- Use Markdown formatting.
"""
}

def create_category_prompt(category: str):

    instructions = CATEGORY_PROMPTS.get(
        category,
        CATEGORY_PROMPTS["technical"]
    )

    return ChatPromptTemplate.from_messages([
        (
            "system",
            instructions
        ),
        (
            "human",
            """
Interview Category: {category}

User Question:
{question}

Provide the best possible interview preparation answer.
"""
        )
    ])

# API Route

@app.post("/ask")
async def ask_question(request: QuestionRequest):

    try:

        if not request.question.strip():
            raise HTTPException(
                status_code=400,
                detail="Question cannot be empty."
            )

        category = request.category.lower().strip()

        if category not in CATEGORY_PROMPTS:
            category = "technical"

        prompt = create_category_prompt(category)

        chain = prompt | llm

        response = chain.invoke({
            "category": category,
            "question": request.question
        })

        return {
            "answer": response.content,
            "category": category
        }

    except HTTPException:
        raise

    except Exception as e:
        raise HTTPException(
            status_code=500,
            detail=str(e)
        )



# Health Check

@app.get("/")
def home():
    return {
        "message": "AI Interview Preparation Bot API is running"
    }