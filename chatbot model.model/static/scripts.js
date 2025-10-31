function sendMessage() {
    var message = document.getElementById('user-input').value;
    if (message.trim() == '') return;
    var chatBody = document.getElementById('chat-body');
    chatBody.innerHTML += '<div class="message user-message">' + message + '</div>';
    document.getElementById('user-input').value = '';
    fetch('/chat', {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json'
        },
        body: JSON.stringify({ message: message })
