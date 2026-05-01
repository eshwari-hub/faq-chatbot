// FAQ DATA
const faqs = [
    { q: "what is your return policy", a: "You can return items within 7 days." },
    { q: "how can i contact support", a: "Email us at support@example.com." },
    { q: "what are your working hours", a: "We are open from 9 AM to 6 PM." },
    { q: "where are you located", a: "We are located in Bangalore." },
    { q: "how are you", a: "I'm just a bot, but I'm doing great!" }
];

// CLEAN TEXT
function clean(text) {
    return text.toLowerCase().replace(/[^\w\s]/g, "");
}

// COSINE SIMILARITY
function cosineSimilarity(a, b) {
    let wordsA = a.split(" ");
    let wordsB = b.split(" ");

    let common = wordsA.filter(w => wordsB.includes(w)).length;
    return common / Math.sqrt(wordsA.length * wordsB.length);
}

// FIND BEST MATCH
function getBestMatch(input) {
    input = clean(input);

    let best = null;
    let maxScore = 0;

    faqs.forEach(faq => {
        let score = cosineSimilarity(input, clean(faq.q));
        if (score > maxScore) {
            maxScore = score;
            best = faq;
        }
    });

    return maxScore > 0.3 ? best : null;
}

// ADD MESSAGE
function addMessage(text, className) {
    let chatBox = document.getElementById("chatBox");
    chatBox.innerHTML += `<div class="message ${className}">${text}</div>`;
    chatBox.scrollTop = chatBox.scrollHeight;
}

// SEND MESSAGE
function sendMessage() {
    let input = document.getElementById("userInput").value;
    if (!input) return;

    addMessage(input, "user");
    document.getElementById("userInput").value = "";

    // Typing animation
    addMessage("•••", "bot");

    setTimeout(() => {
        let chatBox = document.getElementById("chatBox");
        chatBox.lastChild.remove();

        let match = getBestMatch(input);
        let reply = match
            ? match.a
            : "Sorry, I didn’t understand that. Try asking about return policy, support, or location.";

        addMessage(reply, "bot");
    }, 1000);
}

// ENTER KEY SUPPORT
document.getElementById("userInput").addEventListener("keypress", function(e) {
    if (e.key === "Enter") {
        sendMessage();
    }
});

// VOICE INPUT
function startVoice() {
    let recognition = new (window.SpeechRecognition || window.webkitSpeechRecognition)();
    recognition.lang = "en-US";

    recognition.onresult = function(event) {
        let text = event.results[0][0].transcript;
        document.getElementById("userInput").value = text;
        sendMessage();
    };

    recognition.start();
}

// WELCOME MESSAGE
window.onload = () => {
    addMessage("Hi! Ask me anything about our services 😊", "bot");
    document.getElementById("userInput").focus();
};