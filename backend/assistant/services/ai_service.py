

from functools import lru_cache

from django.conf import settings
from google import genai
from google.genai import types


# Reuse the Gemini client instead of creating one for every request.
@lru_cache(maxsize=1)
def get_gemini_client():
    if not settings.AI_API_KEY:
        raise ValueError("Gemini API key is not configured.")

    return genai.Client(api_key=settings.AI_API_KEY)


def generate_answer(message, language='auto', mode='balanced', file_context=None):

    if settings.AI_PROVIDER.lower() != 'gemini':
        raise ValueError("Gemini provider is not enabled.")

    client = get_gemini_client()

    instructions = (
        "You are Nexora AI, a helpful AI assistant. "
        "Give accurate, clear and friendly answers. "
        "Use simple language and examples when useful. "
        f"Response mode: {mode}. "
        f"Preferred language: {language}. "
        "If language is auto, respond in the user's language. "
        "Avoid unnecessary repetition and lengthy introductions."
    )

    prompt = message

    if file_context:
        prompt += f"\n\nAdditional file context:\n{file_context}"

    response = client.models.generate_content(
        model="gemini-3.8-flash",
        contents=prompt,
        config=types.GenerateContentConfig(
            system_instruction=instructions,
            max_output_tokens=512,
            temperature=0.7,
        )
    )

    if not response.text:
        raise ValueError("Gemini returned an empty response.")

    return response.text
