from flask import Flask, request, jsonify
import google.genai as genai

# Initialize the Flask app and Google GenAI client
app = Flask(__name__)
client = genai.Client(api_key="AIzaSyBAPC0hDxQBZTMz6SSbBA7-1zLGGsAJqzw")  # Replace with your actual API key

# Define a route for the home page (root URL)
@app.route('/')
def home():
    return 'Welcome to the Barangay UCAB Chatbot!'

# Define the /chat endpoint for generating content
@app.route('/chat', methods=['POST'])
def chat():
    # Get the user message from the request
    user_message = request.json.get('message')

    if not user_message:
        return jsonify({"error": "Message is required"}), 400

    # Call Gemini API to generate content
    try:
        response = client.models.generate_content(
            model="gemini-3-flash-preview", 
            contents=user_message
        )
        
        bot_reply = response.text
        return jsonify({"response": bot_reply})

    except Exception as e:
        return jsonify({"error": str(e)})

# Run the app
if __name__ == '__main__':
    app.run(debug=True, port=5001)