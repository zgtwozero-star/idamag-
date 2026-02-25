// Function to send a message and receive a response from the Flask server (Gemini API)
async function fetchGeminiResponse(message) {
  const response = await fetch('http://localhost:5000/chat', {  // Your Flask backend URL
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      message: message,  // Send the user's message
    }),
  });

  const data = await response.json();
  return data.response || "Sorry, I couldn't get a response.";  // Handle any errors gracefully
}

// Function to handle user input and AI response
function sendMessage() {
  const userMessage = chatInput.value.trim();
  if (!userMessage) return;

  // Display the user's message
  addChatBubble(userMessage, "user");

  // Get response from Gemini (via Flask)
  fetchGeminiResponse(userMessage)
    .then((reply) => {
      setTimeout(() => addChatBubble(reply, "bot"), 350);
    })
    .catch((err) => {
      console.error("Error fetching response from Gemini:", err);
      addChatBubble("Sorry, I couldn't get a response. Please try again later.", "bot");
    });

  // Clear the input field
  chatInput.value = "";
}

// Function to add message bubbles to the chat panel
function addChatBubble(text, type) {
  const bubble = document.createElement("div");
  bubble.className = "msg " + type;
  bubble.innerHTML = text;
  chatBox.appendChild(bubble);
  chatBox.scrollTop = chatBox.scrollHeight;
}