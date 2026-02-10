from sqlalchemy.orm import Session
from . import models, schemas

def get_all_students(db: Session):
    return db.query(models.Student).all()

def create_student(db: Session, student: schemas.StudentCreate):
    db_student = models.Student(name=student.name, email=student.email)
    db.add(db_student)
    db.commit()
    db.refresh(db_student)
    
    # Add initial subject automatically upon student creation
    new_sub = models.Subject(name=student.initial_subject, student_id=db_student.id)
    db.add(new_sub)
    db.commit()
    db.refresh(db_student)
    return db_student

def enroll_in_subject(db: Session, student_id: int, subject_name: str):
    new_sub = models.Subject(name=subject_name, student_id=student_id)
    db.add(new_sub)
    db.commit()
    db.refresh(new_sub)
    return new_sub

def update_student(db: Session, student_id: int, data: schemas.StudentUpdate):
    db_student = db.query(models.Student).filter(models.Student.id == student_id).first()
    if db_student:
        db_student.name = data.name
        db_student.email = data.email
        db.commit()
        db.refresh(db_student)
    return db_student

def delete_student(db: Session, student_id: int):
    db_student = db.query(models.Student).filter(models.Student.id == student_id).first()
    if db_student:
        db.delete(db_student)
        db.commit()
        return True
    return False