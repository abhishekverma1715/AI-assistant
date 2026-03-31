document.addEventListener('DOMContentLoaded', () => {
    // --- Element Selection ---
    const inputBox = document.getElementById("inputBox");
    const sendBtn = document.getElementById("sendBtn");
    const micBtn = document.getElementById("micBtn");
    const chatContainer = document.getElementById("chatContainer");
    const CSRF_TOKEN = window.CSRF_TOKEN;

    let recognition;
    let isListening = false;

    // --- Helper Functions ---
    const addMessage = (content, sender) => {
        const typingIndicator = chatContainer.querySelector('.typing-indicator');
        if (typingIndicator) typingIndicator.remove();

        const messageDiv = document.createElement('div');
        messageDiv.classList.add('message', `${sender}-message`);
        const paragraph = document.createElement('p');
        paragraph.textContent = content;
        messageDiv.appendChild(paragraph);
        chatContainer.appendChild(messageDiv);
        scrollToBottom();
    };

    const showTypingIndicator = () => {
        const indicator = document.createElement('div');
        indicator.classList.add('message', 'ai-message', 'typing-indicator');
        indicator.innerHTML = `<span></span><span></span><span></span>`;
        chatContainer.appendChild(indicator);
        scrollToBottom();
    };

    const scrollToBottom = () => {
        chatContainer.scrollTop = chatContainer.scrollHeight;
    };

    const adjustInputHeight = () => {
        inputBox.style.height = 'auto';
        inputBox.style.height = `${inputBox.scrollHeight}px`;
    };

    // --- Main Logic ---
    const handleSendMessage = async () => {
        const userMessage = inputBox.value.trim();
        if (!userMessage) return;

        addMessage(userMessage, 'user');
        inputBox.value = "";
        adjustInputHeight();
        sendBtn.disabled = true;
        inputBox.disabled = true;
        showTypingIndicator();

        try {
            const resp = await fetch("/api/generate/", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                    "X-CSRFToken": CSRF_TOKEN
                },
                body: JSON.stringify({ message: userMessage })
            });

            const data = await resp.json();
            let aiResponse = resp.ok
                ? (data.reply || "I'm sorry, I couldn't generate a response.")
                : (data.error || "An error occurred. Please try again.");

            addMessage(aiResponse, 'ai');
        } catch (err) {
            console.error("Fetch Error:", err);
            addMessage("Network error. Please check your connection and try again.", 'ai');
        } finally {
            sendBtn.disabled = false;
            inputBox.disabled = false;
            inputBox.focus();
        }
    };

    // --- 🎤 Voice Recognition Feature ---
    if ('webkitSpeechRecognition' in window) {
        recognition = new webkitSpeechRecognition();

        // You can switch language to "hi-IN" for Hindi
        recognition.lang = "en-IN";  // change to "hi-IN" for Hindi
        recognition.continuous = false;
        recognition.interimResults = false;

        recognition.onstart = () => {
            console.log("🎙️ Mic started listening...");
            isListening = true;
            micBtn.textContent = "🛑";
            micBtn.classList.add('listening');
            micBtn.setAttribute('aria-label', 'Stop listening');
            micBtn.setAttribute('aria-pressed', 'true');
        };

        recognition.onresult = (event) => {
            console.log("✅ Voice result received:", event.results);
            const transcript = event.results[0][0].transcript;
            inputBox.value = transcript;
            adjustInputHeight();
            handleSendMessage(); // auto send message
        };

        recognition.onerror = (event) => {
            console.error("❌ Speech recognition error:", event.error);
            addMessage("Speech recognition error: " + event.error, 'ai');
            micBtn.textContent = "🎤";
            micBtn.classList.remove('listening');
            micBtn.setAttribute('aria-label', 'Start listening');
            micBtn.setAttribute('aria-pressed', 'false');
        };

        recognition.onend = () => {
            console.log("🛑 Mic stopped listening.");
            isListening = false;
            micBtn.textContent = "🎤";
            micBtn.classList.remove('listening');
            micBtn.setAttribute('aria-label', 'Start listening');
            micBtn.setAttribute('aria-pressed', 'false');
        };

        micBtn.addEventListener("click", () => {
            if (isListening) {
                recognition.stop();
            } else {
                recognition.start();
            }
        });
    } else {
        console.warn("Speech Recognition not supported in this browser.");
        micBtn.disabled = true;
        micBtn.title = "Speech Recognition not supported";
    }

    // --- Event Listeners ---
    sendBtn.addEventListener("click", handleSendMessage);
    inputBox.addEventListener("keydown", (e) => {
        if (e.key === "Enter" && !e.shiftKey) {
            e.preventDefault();
            handleSendMessage();
        }
    });
    inputBox.addEventListener('input', adjustInputHeight);

    // Welcome Message
    addMessage("Hello! How can I assist you today?", 'ai');
});
