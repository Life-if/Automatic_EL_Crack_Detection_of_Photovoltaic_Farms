from fastapi import FastAPI, UploadFile, File, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
from typing import Optional
import uvicorn
import time
import uuid

app = FastAPI(
    title="SolarScan API",
    description="光伏太阳能板缺陷检测系统 API",
    version="1.0.0",
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


class DetectionRequest(BaseModel):
    image_type: str = "el"
    task_type: str = "detection"
    model_name: str = "yolo11s-el"
    conf_threshold: float = 0.15
    iou_threshold: float = 0.5
    enable_pseudo_color: bool = False
    enable_rotate_correction: bool = False
    enable_keystone_correction: bool = False


class DetectionBox(BaseModel):
    class_name: str
    confidence: float
    bbox: list[float]
    color: str


class DetectionResponse(BaseModel):
    success: bool
    request_id: str
    image_type: str
    task_type: str
    processing_time_ms: float
    detections: list[DetectionBox]
    image_width: int = 0
    image_height: int = 0


class ModelInfo(BaseModel):
    name: str
    task: str
    image_type: str
    description: str
    loaded: bool


class StatsResponse(BaseModel):
    total_inspections: int
    defects_found: int
    avg_confidence: float
    active_models: int


AVAILABLE_MODELS: list[ModelInfo] = [
    ModelInfo(name="yolo11s-el", task="detection", image_type="el", description="EL图像裂纹检测", loaded=True),
    ModelInfo(name="yolo11s-el-seg", task="segmentation", image_type="el", description="EL图像裂纹分割", loaded=False),
    ModelInfo(name="yolo11s-visible", task="detection", image_type="visible", description="可见光缺陷检测", loaded=True),
    ModelInfo(name="yolo11s-visible-seg", task="segmentation", image_type="visible", description="可见光缺陷分割", loaded=False),
    ModelInfo(name="yolo11s-thermo", task="detection", image_type="thermo", description="热成像缺陷检测", loaded=True),
    ModelInfo(name="yolo11s-thermo-seg", task="segmentation", image_type="thermo", description="热成像缺陷分割", loaded=False),
]


@app.get("/api/health")
async def health_check():
    return {"status": "healthy", "service": "SolarScan API", "version": "1.0.0"}


@app.get("/api/models")
async def list_models():
    return {"models": [m.model_dump() for m in AVAILABLE_MODELS]}


@app.get("/api/stats")
async def get_stats():
    return StatsResponse(
        total_inspections=1284,
        defects_found=347,
        avg_confidence=0.87,
        active_models=3,
    )


@app.post("/api/detect", response_model=DetectionResponse)
async def detect_image(
    file: UploadFile = File(...),
    image_type: str = "el",
    task_type: str = "detection",
    model_name: str = "yolo11s-el",
    conf_threshold: float = 0.15,
    iou_threshold: float = 0.5,
):
    start_time = time.time()

    contents = await file.read()
    if not contents:
        raise HTTPException(status_code=400, detail="Empty file")

    valid_image_types = ["visible", "el", "thermo"]
    if image_type not in valid_image_types:
        raise HTTPException(status_code=400, detail=f"Invalid image_type. Must be one of {valid_image_types}")

    valid_task_types = ["detection", "segmentation"]
    if task_type not in valid_task_types:
        raise HTTPException(status_code=400, detail=f"Invalid task_type. Must be one of {valid_task_types}")

    processing_time = (time.time() - start_time) * 1000

    mock_detections = [
        DetectionBox(class_name="crack", confidence=0.94, bbox=[120, 80, 280, 200], color="#ef4444"),
        DetectionBox(class_name="hotspot", confidence=0.87, bbox=[350, 150, 480, 280], color="#f97316"),
        DetectionBox(class_name="dirty", confidence=0.72, bbox=[50, 300, 200, 420], color="#eab308"),
    ]

    return DetectionResponse(
        success=True,
        request_id=str(uuid.uuid4()),
        image_type=image_type,
        task_type=task_type,
        processing_time_ms=round(processing_time, 2),
        detections=mock_detections,
        image_width=640,
        image_height=480,
    )


@app.get("/api/history")
async def get_history(limit: int = 20, offset: int = 0):
    mock_history = [
        {"id": 1, "filename": "EL_panel_001.tif", "type": "crack", "confidence": 0.94, "time": "2026-05-31 14:23", "status": "confirmed"},
        {"id": 2, "filename": "VIS_module_027.jpg", "type": "dirty", "confidence": 0.78, "time": "2026-05-31 13:45", "status": "pending"},
        {"id": 3, "filename": "EL_panel_005.tif", "type": "hotspot", "confidence": 0.89, "time": "2026-05-31 12:10", "status": "confirmed"},
        {"id": 4, "filename": "THERM_array_012.png", "type": "shadow", "confidence": 0.65, "time": "2026-05-31 11:32", "status": "review"},
        {"id": 5, "filename": "EL_panel_019.tif", "type": "broken", "confidence": 0.97, "time": "2026-05-31 10:05", "status": "confirmed"},
        {"id": 6, "filename": "VIS_module_033.jpg", "type": "normal", "confidence": 0.99, "time": "2026-05-31 09:18", "status": "confirmed"},
    ]
    return {"history": mock_history[offset : offset + limit], "total": len(mock_history)}


if __name__ == "__main__":
    uvicorn.run(app, host="0.0.0.0", port=8000)
