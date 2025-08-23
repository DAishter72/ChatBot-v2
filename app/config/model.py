from langchain_mistralai import ChatMistralAI
from langchain_cohere import ChatCohere
from langchain_tavily import TavilySearch
from dotenv import load_dotenv

load_dotenv()

cohere = ChatCohere()

model = ChatMistralAI(
    model_name="mistral-large-latest",
    temperature=0,
    max_retries=2,
)

search = TavilySearch(
    max_results=2,
)
