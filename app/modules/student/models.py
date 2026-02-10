from sqlalchemy import Column, Integer, String, ForeignKey
from sqlalchemy.orm import relationship
from app.database import Base

class Student(Base):
    __tablename__ = "students"
    id = Column(Integer, primary_key=True, index=True, autoincrement=True)
    name = Column(String)
    email = Column(String, unique=True)
    
    subjects = relationship("Subject", back_populates="owner", cascade="all, delete-orphan")

class Subject(Base):
    __tablename__ = "subjects"
    id = Column(Integer, primary_key=True, index=True, autoincrement=True)
    name = Column(String)
    student_id = Column(Integer, ForeignKey("students.id"))

    owner = relationship("Student", back_populates="subjects")