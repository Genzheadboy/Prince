document.addEventListener('DOMContentLoaded', function() {

    // ---- Mobile Menu Toggle ----
    const menuBtn = document.getElementById('mobile-menu-btn');
    const mobileMenu = document.getElementById('mobile-menu');
    if (menuBtn && mobileMenu) {
        menuBtn.addEventListener('click', function() {
            mobileMenu.classList.toggle('hidden');
        });
    }

    // ---- Chat Window Toggle ----
    const chatToggle = document.getElementById('chat-toggle');
    const chatWindow = document.getElementById('chat-window');
    const chatClose = document.getElementById('chat-close');
    if (chatToggle && chatWindow && chatClose) {
        chatToggle.addEventListener('click', function() {
            chatWindow.classList.toggle('hidden');
        });
        chatClose.addEventListener('click', function() {
            chatWindow.classList.add('hidden');
        });
    }

    // ---- Chat Messaging ----
    const chatInput = document.getElementById('chat-input');
    const chatSend = document.getElementById('chat-send');
    const chatMessages = document.getElementById('chat-messages');

    function addMessage(text, isUser = false) {
        if (!chatMessages) return;
        const div = document.createElement('div');
        div.className = 'flex items-start gap-2 ' + (isUser ? 'flex-row-reverse' : '');
        div.innerHTML = `
            <div class="w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold ${isUser ? 'bg-blue-600 text-white' : 'bg-cyan-100 text-cyan-700'}">
                ${isUser ? 'U' : 'N'}
            </div>
            <div class="${isUser ? 'bg-blue-600 text-white rounded-lg rounded-tr-none' : 'bg-white rounded-lg rounded-tl-none'} px-3 py-2 shadow-sm max-w-[80%]">
                <p class="text-sm">${text}</p>
            </div>
        `;
        chatMessages.appendChild(div);
        chatMessages.scrollTop = chatMessages.scrollHeight;
    }

    function sendMessage() {
        if (!chatInput || !chatMessages) return;
        const text = chatInput.value.trim();
        if (!text) return;
        addMessage(text, true);
        chatInput.value = '';
        // Auto-reply
        setTimeout(function() {
            addMessage('Thank you for reaching out! Our team will get back to you shortly. 😊');
        }, 800);
    }

    if (chatSend && chatInput) {
        chatSend.addEventListener('click', sendMessage);
        chatInput.addEventListener('keydown', function(e) {
            if (e.key === 'Enter') sendMessage();
        });
    }

});