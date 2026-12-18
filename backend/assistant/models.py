from django.db import models
class UploadedAsset(models.Model):
 file=models.FileField(upload_to='uploads/%Y/%m/')
 original_name=models.CharField(max_length=255)
 content_type=models.CharField(max_length=150,blank=True)
 size_bytes=models.PositiveBigIntegerField(default=0)
 created_at=models.DateTimeField(auto_now_add=True)
 def __str__(self): return self.original_name
class Conversation(models.Model):
 title=models.CharField(max_length=180,default='New conversation')
 created_at=models.DateTimeField(auto_now_add=True)
 updated_at=models.DateTimeField(auto_now=True)
class ChatMessage(models.Model):
 conversation=models.ForeignKey(Conversation,on_delete=models.CASCADE,related_name='messages')
 role=models.CharField(max_length=20)
 content=models.TextField()
 created_at=models.DateTimeField(auto_now_add=True)
