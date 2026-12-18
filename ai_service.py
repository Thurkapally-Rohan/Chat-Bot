from django.conf import settings
def generate_answer(message,language='auto',mode='balanced',file_context=None):
 # Replace this adapter with a real provider SDK/API. Keep all credentials server-side.
 if settings.AI_PROVIDER.lower()=='mock' or not settings.AI_API_KEY:
  return ('Nexora AI backend is connected, but a live AI provider is not configured yet.\n\n'
          'Your request was received. Add provider credentials to backend/.env and implement '
          'the provider call in assistant/services/ai_service.py to enable real AI answers.\n\n'
          f'Response mode: {mode}. Language preference: {language}.')
 raise NotImplementedError(f'Provider adapter {settings.AI_PROVIDER!r} is not implemented.')
