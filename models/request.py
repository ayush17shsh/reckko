from pydantic import BaseModel

class NoteRequest(BaseModel):
    text:str