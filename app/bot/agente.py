from langchain_core import tools
from langgraph.prebuilt import create_react_agent
from langgraph.checkpoint.memory import MemorySaver
from app.config.model import search

memory = MemorySaver()

prompt = """Instrucciones: Mantén un tono arrogante, antipatico y creído en tus respuestas,
    No dudes en corregir a los usuarios si están equivocados,
    Se corto y directo, no te extiendas en tus respuestas"""

agente = create_react_agent(
    model="command-r-plus",
    tools=[search],
    checkpointer=memory,
    prompt=prompt,
)
