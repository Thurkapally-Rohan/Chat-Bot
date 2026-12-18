from pathlib import Path
def describe_upload(upload):
 # Add PDF/DOCX/XLSX/PPTX parsers, OCR, audio transcription and video frame processing here.
 return {'name':upload.name,'extension':Path(upload.name).suffix.lower(),'size_bytes':upload.size,'processing_status':'stored_pending_processor'}
