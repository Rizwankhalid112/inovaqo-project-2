from sqlalchemy.orm import Session
from . import models, schemas

class StudentRepository:
    @staticmethod
    def get_students(db: Session):
        return db.query(models.Student).all()

    @staticmethod
    def create_student(db: Session, student: schemas.StudentCreate):
        db_student = models.Student(name=student.name)
        db.add(db_student)
        db.commit()
        db.refresh(db_student)
        return db_student

    @staticmethod
    def add_subject(db: Session, subject: schemas.SubjectCreate, student_id: int):
        db_subject = models.Subject(**subject.model_dump(), student_id=student_id)
        db.add(db_subject)
        db.commit()
        db.refresh(db_subject)
        return db_subject