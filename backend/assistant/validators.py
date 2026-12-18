from pathlib import Path
from django.conf import settings
from rest_framework.exceptions import ValidationError
ALLOWED_EXTENSIONS=set('pdf doc docx txt rtf odt md png jpg jpeg webp gif bmp tif tiff svg xls xlsx csv ods json xml ppt pptx odp py js jsx ts html css java c cpp sql php zip mp3 wav m4a aac ogg mp4 mov avi mkv webm'.split())
def validate_upload(upload):
 extension=Path(upload.name).suffix.lower().lstrip('.')
 if extension not in ALLOWED_EXTENSIONS: raise ValidationError(f'Unsupported file extension: .{extension or "unknown"}')
 if upload.size>settings.MAX_UPLOAD_SIZE_MB*1024*1024: raise ValidationError(f'{upload.name} exceeds the {settings.MAX_UPLOAD_SIZE_MB} MB limit.')
 return upload
