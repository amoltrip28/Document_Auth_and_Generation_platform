from pydantic import BaseModel
from typing import Optional, List
from datetime import datetime

class UserBase(BaseModel):
    email: str

class UserCreate(UserBase):
    password: str

class User(UserBase):
    id: int
    is_active: bool
    # projects: List[Project] = []

    class Config:
        orm_mode = True

class Token(BaseModel):
    access_token: str
    token_type: str

class TokenData(BaseModel):
    email: Optional[str] = None

class SectionBase(BaseModel):
    section_title: str
    order_index: int

class SectionCreate(SectionBase):
    content: Optional[str] = None

class Section(SectionBase):
    id: int
    project_id: int
    content: Optional[str] = None

    class Config:
        orm_mode = True

class ProjectBase(BaseModel):
    title: str
    document_type: str
    main_topic: str

class ProjectCreate(ProjectBase):
    pass

class Project(ProjectBase):
    id: int
    owner_id: int
    created_at: datetime
    sections: List[Section] = []

    class Config:
        orm_mode = True
