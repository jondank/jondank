from fastapi import APIRouter, HTTPException, UploadFile, File, Depends
from fastapi.responses import FileResponse
from pathlib import Path
import shutil
import uuid
import os
from PIL import Image
import io
from routes.admin import verify_token

router = APIRouter(prefix="/upload", tags=["upload"])

# Create uploads directory
UPLOAD_DIR = Path("/app/uploads")
UPLOAD_DIR.mkdir(exist_ok=True)

# Allowed image extensions
ALLOWED_EXTENSIONS = {".jpg", ".jpeg", ".png", ".gif", ".webp"}

def is_allowed_file(filename: str) -> bool:
    return Path(filename).suffix.lower() in ALLOWED_EXTENSIONS

def resize_image(image_file: UploadFile, max_size: tuple = (1200, 1200)) -> bytes:
    """Resize image while maintaining aspect ratio"""
    image = Image.open(image_file.file)
    
    # Convert to RGB if necessary
    if image.mode in ("RGBA", "P"):
        image = image.convert("RGB")
    
    # Resize maintaining aspect ratio
    image.thumbnail(max_size, Image.Resampling.LANCZOS)
    
    # Save to bytes
    output = io.BytesIO()
    image.save(output, format="JPEG", quality=85, optimize=True)
    return output.getvalue()

@router.post("/image")
async def upload_image(file: UploadFile = File(...), current_user: str = Depends(verify_token)):
    """Upload and process an image file"""
    
    if not file.filename:
        raise HTTPException(status_code=400, detail="No file selected")
    
    if not is_allowed_file(file.filename):
        raise HTTPException(status_code=400, detail="Invalid file type. Only images are allowed.")
    
    # Generate unique filename
    file_extension = Path(file.filename).suffix.lower()
    unique_filename = f"{uuid.uuid4()}{file_extension}"
    file_path = UPLOAD_DIR / unique_filename
    
    try:
        # Resize and save image
        if file_extension in {".jpg", ".jpeg", ".png"}:
            resized_image = resize_image(file)
            with open(file_path, "wb") as f:
                f.write(resized_image)
        else:
            # For GIF and WebP, save as-is
            with open(file_path, "wb") as f:
                shutil.copyfileobj(file.file, f)
        
        # Return the file URL
        file_url = f"/api/upload/serve/{unique_filename}"
        return {
            "message": "File uploaded successfully",
            "filename": unique_filename,
            "url": file_url,
            "original_name": file.filename
        }
        
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"Failed to upload file: {str(e)}")

@router.get("/serve/{filename}")
async def serve_file(filename: str):
    """Serve uploaded files"""
    file_path = UPLOAD_DIR / filename
    
    if not file_path.exists():
        raise HTTPException(status_code=404, detail="File not found")
    
    return FileResponse(file_path)

@router.delete("/{filename}")
async def delete_file(filename: str, current_user: str = Depends(verify_token)):
    """Delete uploaded file"""
    file_path = UPLOAD_DIR / filename
    
    if not file_path.exists():
        raise HTTPException(status_code=404, detail="File not found")
    
    try:
        file_path.unlink()
        return {"message": "File deleted successfully"}
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"Failed to delete file: {str(e)}")

@router.get("/list")
async def list_files(current_user: str = Depends(verify_token)):
    """List all uploaded files"""
    files = []
    for file_path in UPLOAD_DIR.iterdir():
        if file_path.is_file():
            files.append({
                "filename": file_path.name,
                "url": f"/api/upload/serve/{file_path.name}",
                "size": file_path.stat().st_size
            })
    
    return {"files": files}