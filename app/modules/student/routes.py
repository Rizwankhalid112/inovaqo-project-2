from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
from app.database import get_db
from . import schemas, services

router = APIRouter()

@router.post("/", response_model=schemas.StudentResponse)
def create(student: schemas.StudentCreate, db: Session = Depends(get_db)):
    return services.create_student(db, student)

@router.get("/", response_model=list[schemas.StudentResponse])
def read_all(db: Session = Depends(get_db)):
    return services.get_all_students(db)

@router.post("/{student_id}/enroll")
def enroll(student_id: int, subject: schemas.SubjectBase, db: Session = Depends(get_db)):
    # You can call this multiple times to add 6-7 subjects
    return services.enroll_in_subject(db, student_id, subject.name)

@router.put("/{student_id}", response_model=schemas.StudentResponse)
def update(student_id: int, data: schemas.StudentUpdate, db: Session = Depends(get_db)):
    return services.update_student(db, student_id, data)

@router.delete("/{student_id}")
def delete(student_id: int, db: Session = Depends(get_db)):
    if services.delete_student(db, student_id):
        return {"message": "Student and their subjects deleted successfully"}
    raise HTTPException(status_code=404, detail="Student not found")