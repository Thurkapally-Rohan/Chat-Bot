from django.contrib import admin
from .models import UploadedAsset,Conversation,ChatMessage
admin.site.register(UploadedAsset)
admin.site.register(Conversation)
admin.site.register(ChatMessage)
