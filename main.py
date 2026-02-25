from fastapi import FastAPI
from models.request import NoteRequest
from ai.client import generate_note
from models.request import NoteRequest
from fastapi.middleware.cors import CORSMiddleware
from dotenv import load_dotenv
load_dotenv()


app = FastAPI( 
    title= "Reckko V1 ",
    description="A minimal AI service that writes short observation notes from text",
    version='1.0.0'
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5500"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

@app.post("/note")
def note(req: NoteRequest):
    print("RECEIVED:", req.text)
    answer = generate_note(req.text)
    return {"answer": answer}




