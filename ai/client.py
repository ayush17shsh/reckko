import os
from dotenv import load_dotenv
from groq import Groq
from ai.prompts import NOTE_SYSTEM_PROMPT 
load_dotenv()

client = Groq(api_key=os.getenv("GROQ_API_KEY"))

def generate_note(text: str) -> str:
    response = client.chat.completions.create(
        model="llama-3.1-8b-instant",
        messages=[
            {
                "role": "system",
                "content": NOTE_SYSTEM_PROMPT
            },
            {
                "role": "user",
                "content": text
            }
        ],
        temperature=0.4,
        max_tokens=120
    )

    return response.choices[0].message.content
    