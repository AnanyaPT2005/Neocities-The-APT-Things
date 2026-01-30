
// Load old messages on page load
window.onload = function() {
    let saved = localStorage.getItem("chatMessages");
    if (saved) {
        document.getElementById("message-display").innerHTML = saved;
    }
};

function sendMessage() {
    let input = document.getElementById("msg");
    let text = input.value.trim();
    if (!text) return;

    let chat = document.getElementById("message-display");

    let msgbubble = document.createElement("p");
    msgbubble.className = "message-bubble";
    msgbubble.textContent = text;
    chat.appendChild(msgbubble);

    // save updated messages
    localStorage.setItem("chatMessages", chat.innerHTML);

    chat.scrollTop = chat.scrollHeight;
    input.value = "";
}
//https://devils.neocities.org/index2
