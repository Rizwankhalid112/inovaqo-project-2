from pydantic import BaseModel, EmailStr
from typing import List

class SubjectBase(BaseModel):
    name: str

class SubjectResponse(SubjectBase):
    id: int
    class Config:
        from_attributes = True

class StudentBase(BaseModel):
    name: str
    email: EmailStr

class StudentCreate(StudentBase):
    initial_subject: str 

class StudentUpdate(StudentBase):
    pass

class StudentResponse(StudentBase):
    id: int
    subjects: List[SubjectResponse]
    class Config:
        from_attributes = True