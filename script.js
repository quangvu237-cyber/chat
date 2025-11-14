const messageForm = document.getElementById("message-form");
const messageInput = document.getElementById("message-input");
const messageArea = document.getElementById("message-area");

// Hàm tạo giờ hiện tại
function getTime() {
    const now = new Date();
    let h = now.getHours().toString().padStart(2, "0");
    let m = now.getMinutes().toString().padStart(2, "0");
    return `${h}:${m}`;
}

// Hàm thêm tin nhắn
function addMessage(text, type) {
    const wrapper = document.createElement("div");
    wrapper.classList.add("message", type);

    // Nội dung tin nhắn
    const msgText = document.createElement("div");
    msgText.textContent = text;

    // Thời gian
    const time = document.createElement("div");
    time.classList.add("time");
    time.textContent = getTime();

    wrapper.appendChild(msgText);
    wrapper.appendChild(time);

    messageArea.appendChild(wrapper);

    // Cuộn xuống cuối
    messageArea.scrollTop = messageArea.scrollHeight;
}

// Xử lý gửi tin
messageForm.addEventListener("submit", function (e) {
    e.preventDefault();

    const text = messageInput.value.trim();
    if (text === "") return;

    addMessage(text, "sent");
    messageInput.value = "";

    // Giả lập người khác trả lời
    setTimeout(() => {
        addMessage("Đã nhận: " + text, "received");
    }, 600);
});
