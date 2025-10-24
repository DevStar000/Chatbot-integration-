class Chatbot {
  constructor(containerId, apiEndpoint) {
    this.container = document.getElementById(containerId);
    this.apiEndpoint = apiEndpoint;
    this.init();
  }

  init() {
    this.container.innerHTML = `
      <button class="chatbot-button">💬</button>
      <div class="chatbot-window">
        <div class="chatbot-header">AI Assistant</div>
        <div class="chatbot-messages"></div>
        <div class="chatbot-input">
          <input type="text" placeholder="Type your message..." />
          <button>Send</button>
        </div>
      </div>
    `;

    this.button = this.container.querySelector(".chatbot-button");
    this.window = this.container.querySelector(".chatbot-window");
    this.messages = this.container.querySelector(".chatbot-messages");
    this.input = this.container.querySelector("input");
    this.sendButton = this.container.querySelector(".chatbot-input button");

    this.button.addEventListener("click", () => this.toggleChat());
    this.sendButton.addEventListener("click", () => this.handleSend());
    this.input.addEventListener("keypress", (e) => {
      if (e.key === "Enter") this.handleSend();
    });
  }

  toggleChat() {
    const isVisible = this.window.style.display === "flex";
    this.window.style.display = isVisible ? "none" : "flex";
  }

  async handleSend() {
    const text = this.input.value.trim();
    if (!text) return;

    this.addMessage(text, "user");
    this.input.value = "";

    try {
      const response = await fetch(this.apiEndpoint, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ message: text }),
      });

      const data = await response.json();
      this.addMessage(data.reply || "No response received.", "bot");
    } catch (error) {
      console.error(error);
      this.addMessage("Error connecting to server.", "bot");
    }
  }

  addMessage(text, sender) {
    const msg = document.createElement("div");
    msg.classList.add("message", sender);
    msg.textContent = text;
    this.messages.appendChild(msg);
    this.messages.scrollTop = this.messages.scrollHeight;
  }
}

// ✅ Example usage:
new Chatbot("chatbot-container", "https://your-backend-endpoint.com/chat");
