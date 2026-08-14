import os

from fastapi import FastAPI, Request
from fastapi.responses import HTMLResponse, JSONResponse
from fastapi.staticfiles import StaticFiles
from fastapi.templating import Jinja2Templates

from .db import create_table_if_not_exists, put_student, get_all_students


app = FastAPI()

app.mount("/static", StaticFiles(directory="static"), name="static")

templates = Jinja2Templates(directory="templates")


@app.on_event("startup")
def startup_event():
    table_name = os.getenv("STUDENT_TABLE", "StudentData")
    create_table_if_not_exists(table_name)


@app.get("/", response_class=HTMLResponse)
def read_index(request: Request):
    return templates.TemplateResponse(
        "student.html",
        {"request": request}
    )


@app.get("/students")
def list_students():
    return JSONResponse(get_all_students())


@app.post("/students")
async def create_student(student: dict):
    put_student(student)

    return {
        "status": "ok",
        "student_id": student.get("student_id")
    }