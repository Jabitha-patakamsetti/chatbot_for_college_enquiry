from django.shortcuts import render
from django.http import JsonResponse
from django.views.decorators.csrf import csrf_exempt
import json
import random
from .nlp import get_response
from . import nlp  # Import the nlp module

 # Ensure you're using the correct import

# Function to render the index page
def index(request):
    return render(request, "chatbot/index.html")  # Ensure index.html exists in chatbot/templates/chatbot/

# Function to render the chatbot page
def chatbot(request):
    return render(request, "chatbot/chatbot.html")  # Ensure chatbot.html exists in chatbot/templates/chatbot/

# Function to handle chatbot responses

@csrf_exempt
def get_response(request):
    if request.method == "POST":
        try:
            user_input = request.POST.get("message")  # Get user input from the request
            if not user_input:
                return JsonResponse({'message': "Invalid input."})

            try:
                bot_response = nlp.get_response(user_input)
            except Exception as e:
                bot_response = "Error: " + str(e)  # Return the exact error
  # Call the NLP function for a response
            return JsonResponse({'message': bot_response})
        except Exception as e:
            print(f"Error: {e}")
            return JsonResponse({'message': "Error fetching message."})
    else:
        return JsonResponse({'message': "Invalid request method."})

