from typing import Literal

from fastapi import FastAPI
from pydantic import BaseModel, Field

app = FastAPI(
    title="Brighton AI Studio Demo API",
    description="A small demo API scaffold. No external AI provider is connected.",
    version="0.1.0",
)


class DemoRequest(BaseModel):
    tool: Literal["chat", "writer", "image", "video", "study", "translator"]
    prompt: str = Field(min_length=1, max_length=4000)


@app.get("/health")
def health():
    return {"ok": True, "mode": "demo"}


@app.post("/api/demo")
def demo(request: DemoRequest):
    return {
        "mode": "demo",
        "tool": request.tool,
        "message": (
            f"Brighton AI Studio received your {request.tool} idea. "
            "Connect an AI provider on a secure backend to generate a real result."
        ),
        "promptLength": len(request.prompt.strip()),
    }
