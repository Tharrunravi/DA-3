const chatbox = document.getElementById("chatbox");
const input = document.getElementById("userInput");

function addMessage(text, sender) {
    const div = document.createElement("div");
    div.classList.add("message", sender);
    div.textContent = text;
    chatbox.appendChild(div);
    chatbox.scrollTop = chatbox.scrollHeight;
}

function botReply(msg) {
    msg = msg.toLowerCase();

    if (msg.includes("hello") || msg.includes("hi")) {
        return "Hi there! How can I help? 😊";
    }

    if (msg.includes("name")) {
        return "I’m MiniBot — a simple chatbot model.";
    }

    if (msg.includes("date")) {
        return "Today's date is: " + new Date().toLocaleDateString();
    }

    if (msg.includes("joke")) {
        return "Why did the computer go to the doctor? Because it had a virus! 😂";
    }

    if (msg.includes("bye")) {
        return "Goodbye! Have a great day 👋";
    }

    return "I’m not sure about that, but I'm learning!";
}

function sendMessage() {
    let text = input.value.trim();
    if (!text) return;

    addMessage(text, "user");
    input.value = "";

    setTimeout(() => {
        const reply = botReply(text);
        addMessage(reply, "bot");
    }, 400);
}

input.addEventListener("keydown", e => {
    if (e.key === "Enter") sendMessage();
});