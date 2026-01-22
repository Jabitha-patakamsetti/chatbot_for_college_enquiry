import json
import random
import nltk
from nltk.stem import WordNetLemmatizer
from fuzzywuzzy import fuzz
import os

# Initialize lemmatizer
lemmatizer = WordNetLemmatizer()

# Load intents from JSON
BASE_DIR = os.path.dirname(os.path.abspath(__file__))
INTENTS_FILE = os.path.join(BASE_DIR, 'static', 'intents.json')

# Load intents from JSON file
with open(INTENTS_FILE, 'r') as file:
    intents = json.load(file)

# Preprocess user input
def preprocess_input(user_input):
    tokens = nltk.word_tokenize(user_input.lower())
    tokens = [lemmatizer.lemmatize(word) for word in tokens]
    return " ".join(tokens)

def get_response(user_input, threshold=85):
    """
    Matches normalized user input with normalized intent patterns using fuzzy matching.
    """
    preprocessed_input = preprocess_input(user_input)  # Already lowercased & lemmatized

    best_match = None
    highest_score = 0

    for intent in intents['intents']:
        for pattern in intent['patterns']:
            normalized_pattern = preprocess_input(pattern)
            score = fuzz.ratio(preprocessed_input, normalized_pattern)

            if score > highest_score:
                highest_score = score
                best_match = intent

    if best_match and highest_score >= threshold:
        return random.choice(best_match['responses'])

    return "I'm sorry, I don't have an answer for that. Please contact the administration."
