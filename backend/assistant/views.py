
import time

from rest_framework.views import APIView
from rest_framework.response import Response
from rest_framework import status

from django.conf import settings

from .serializers import ChatRequestSerializer
from .validators import validate_upload
from .models import UploadedAsset
from .services.ai_service import generate_answer
from .services.file_service import describe_upload


class HealthView(APIView):
    def get(self, request):
        return Response({
            'status': 'ok',
            'application': 'Nexora AI',
            'provider': settings.AI_PROVIDER
        })


class ChatView(APIView):
    def post(self, request):
        request_start = time.perf_counter()

        serializer = ChatRequestSerializer(data=request.data)
        serializer.is_valid(raise_exception=True)

        message = serializer.validated_data.get('message', '').strip()
        uploads = request.FILES.getlist('files')

        if not message and not uploads:
            return Response(
                {'error': 'Enter a message or attach at least one file.'},
                status=status.HTTP_400_BAD_REQUEST
            )

        metadata = []

        file_start = time.perf_counter()

        for uploaded in uploads[:10]:
            validate_upload(uploaded)

            asset = UploadedAsset.objects.create(
                file=uploaded,
                original_name=uploaded.name,
                content_type=getattr(uploaded, 'content_type', '') or '',
                size_bytes=uploaded.size
            )

            metadata.append(describe_upload(asset.file))

        file_time = time.perf_counter() - file_start

        ai_start = time.perf_counter()

        answer = generate_answer(
            message or 'Please analyze the attached file(s).',
            serializer.validated_data.get('language', 'auto'),
            serializer.validated_data.get('mode', 'balanced'),
            metadata
        )

        ai_time = time.perf_counter() - ai_start
        total_time = time.perf_counter() - request_start

        print(f"File processing time: {file_time:.2f} seconds")
        print(f"AI generation time: {ai_time:.2f} seconds")
        print(f"Total Django request time: {total_time:.2f} seconds")

        return Response({
            'answer': answer,
            'files': metadata,
            'provider': settings.AI_PROVIDER
        })


class UploadView(APIView):
    def post(self, request):
        uploads = request.FILES.getlist('files')

        if not uploads:
            return Response(
                {'error': 'No files were provided.'},
                status=status.HTTP_400_BAD_REQUEST
            )

        saved = []

        for uploaded in uploads[:10]:
            validate_upload(uploaded)

            asset = UploadedAsset.objects.create(
                file=uploaded,
                original_name=uploaded.name,
                content_type=getattr(uploaded, 'content_type', '') or '',
                size_bytes=uploaded.size
            )

            saved.append(describe_upload(asset.file))

        return Response(
            {'uploaded': saved},
            status=status.HTTP_201_CREATED
        )
