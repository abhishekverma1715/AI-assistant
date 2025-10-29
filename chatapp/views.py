import os
import json
import requests
from django.shortcuts import render
from django.http import JsonResponse, HttpResponseBadRequest
from django.views.decorators.http import require_POST

GOOGLE_API_ENDPOINT = "https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash:generateContent"
API_KEY = os.environ.get("GOOGLE_API_KEY")

def chat_view(request):
    return render(request, "chatapp/chat.html")

@require_POST
def generate_response(request):
    try:
        payload = json.loads(request.body)
        message = payload.get("message", "").strip()
    except Exception:
        return HttpResponseBadRequest("Invalid JSON")

    if not message:
        return JsonResponse({"error": "Empty message"}, status=400)
    if not API_KEY:
        return JsonResponse({"error": "Missing API key"}, status=500)

    body = {
        "contents": [{
            "role": "user",
            "parts": [{"text": f"{message} in 50 words"}]
        }]
    }

    try:
        resp = requests.post(
            f"{GOOGLE_API_ENDPOINT}?key={API_KEY}",
            headers={"Content-Type": "application/json"},
            json=body, timeout=15
        )
        resp.raise_for_status()
        data = resp.json()
        reply = (
            data.get("candidates", [{}])[0]
                .get("content", {})
                .get("parts", [{}])[0]
                .get("text", "")
                .strip()
        ) or "No response from API."

        return JsonResponse({"reply": reply})
    except requests.RequestException as e:
        return JsonResponse({"error": "API error", "details": str(e)}, status=502)
