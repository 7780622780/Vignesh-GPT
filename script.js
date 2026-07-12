// CONFIGURATION: Put your Gemini API Key here
const API_KEY = "Gemini API Key"; 
const API_URL = `AQ.Ab8RN6Jbd3e0s0suuo8Pr0tP5qsWEwP74EDj1pm573ZmBHYSRA`;

// Get HTML elements to manipulate them
const chatBox = document.getElementById("chatBox");
const userInput = document.getElementById("userInput");
const sendBtn = document.getElementById("sendBtn");

// Function to add messages to the screen
function appendMessage(text, className) {
    const messageDiv = document.createElement("div");
    messageDiv.classList.add("message", className);
    messageDiv.innerText = text;
    chatBox.appendChild(messageDiv);
    
    // Automatically scroll to the bottom of the chat window
    chatBox.scrollTop = chatBox.scrollHeight;
}

// Function to call the Gemini API
async function fetchBotResponse(userPrompt) {
    // Add a temporary loading message for the user
    appendMessage("Thinking...", "bot-message");
    const loadingMessage = chatBox.lastChild;

    try {
        const response = await fetch(API_URL, {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                contents: [{
                    parts: [{ text: userPrompt }]
                }]
            })
        });

        const data = await response.json();
        
        // Remove the temporary loading message
        loadingMessage.remove();

        // Extract the text content safely from Google's response format
        if (data.candidates && data.candidates[0].content.parts[0].text) {
            const botText = data.candidates[0].content.parts[0].text;
            appendMessage(botText, "bot-message");
        } else {
            appendMessage("Sorry, I couldn't process that response.", "bot-message");
        }

    } catch (error) {
        console.error("Error calling Gemini API:", error);
        loadingMessage.remove();
        appendMessage("Oops! Something went wrong connecting to the AI.", "bot-message");
    }
}

// Function that handles the user clicking send
function handleSend() {
    const text = userInput.value.trim();
    if (!text) return; // Do nothing if input is empty

    appendMessage(text, "user-message"); // Show user's message
    userInput.value = ""; // Clear the input box

    fetchBotResponse(text); // Fetch AI response
}

// Event Listeners
sendBtn.addEventListener("click", handleSend);

// Allow user to send message by pressing "Enter" key on keyboard
userInput.addEventListener("keydown", (event) => {
    if (event.key === "Enter") {
        handleSend();
    }
});
