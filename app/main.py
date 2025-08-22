from fastapi import FastAPI
from fastapi.responses import JSONResponse
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
from app.bot.agente import agente
from dotenv import load_dotenv

load_dotenv()

app = FastAPI()


class ChatMessage(BaseModel):
    message: str


app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://127.0.0.1:8000", "http://127.0.0.1:5500"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


@app.get("/health")
async def health_check():
    return JSONResponse(
        status_code=200,
        content={"status": "OK", "message": "Servidor funcionando correctamente"}
    )


@app.post("/chat")
async def chat(request: ChatMessage):
    """Punto de entrada para el chat del agente."""
    config = {
        "configurable": {"thread_id": 1},
    }
    response = agente.invoke(
        {"messages": [{"role": "user", "content": request.message}]}, config)
    return {"response": response["messages"][-1].content}
