from fastapi import APIRouter

router = APIRouter(
    prefix="/generation",
    tags=["generation"],
)

@router.get("/")
def read_generation():
    return {"message": "Generation API"}
