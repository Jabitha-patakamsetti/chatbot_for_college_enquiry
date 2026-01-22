// function toggleChat() {
//     const chatbox = document.getElementById('chatbox');
//     chatbox.style.display = (chatbox.style.display === 'none' || chatbox.style.display === '') ? 'block' : 'none';
// }

// function sendMessage() {
//     const userInput = document.getElementById('user-input').value;
//     if (userInput.trim() === '') return;
    
//     const chatContent = document.getElementById('chat-content');
    
//     // Display user message
//     const userMessage = document.createElement('div');
//     userMessage.textContent = `You: ${userInput}`;
//     chatContent.appendChild(userMessage);
    
//     // Clear input
//     document.getElementById('user-input').value = '';
    
//     // Send message to server
//     fetch('/chatbot/get_response/', {
//         method: 'POST',
//         headers: {
//             'Content-Type': 'application/json',
//             'X-CSRFToken': getCookie('csrftoken')
//         },
//         body: JSON.stringify({ message: userInput })
//     })
//     .then(response => response.json())
//     .then(data => {
//         const botMessage = document.createElement('div');
//         botMessage.textContent = `Bot: ${data.response}`;
//         chatContent.appendChild(botMessage);
//         chatContent.scrollTop = chatContent.scrollHeight;
//     });
// }

// function getCookie(name) {
//     let cookieValue = null;
//     if (document.cookie && document.cookie !== '') {
//         const cookies = document.cookie.split(';');
//         for (let i = 0; i < cookies.length; i++) {
//             const cookie = cookies[i].trim();
//             if (cookie.substring(0, name.length + 1) === (name + '=')) {
//                 cookieValue = decodeURIComponent(cookie.substring(name.length + 1));
//                 break;
//             }
//         }
//     }
//     return cookieValue;
// }
$(document).ready(function () {
    // Send message when user clicks the send button or presses Enter
    $('#user-input').keypress(function (e) {
        if (e.which === 13) { // Enter key
            sendMessage();
        }
    });

    $('.chat-input button').click(function () {
        sendMessage();
    });
});

function sendMessage() {
    let userInput = $('#user-input').val().trim();

    if (userInput === '') {
        return;
    }

    // Display user message
    displayMessage(userInput, 'user-message');

    // Send AJAX request to the backend
    $.ajax({
        url: '/get_response/',
        type: 'POST',
        data: {
            message: userInput,
            csrfmiddlewaretoken: getCSRFToken()
        },
        success: function (response) {
            displayMessage(response.message, 'bot-message');
        },
        error: function () {
            displayMessage("Error: Unable to get response. Please try again.", 'bot-message');
        }
    });

    // Clear input field
    $('#user-input').val('');
}

// Display messages in the chat content area
function displayMessage(message, className) {
    let messageElement = `<p class="${className}">${message}</p>`;
    $('#chat-content').append(messageElement);
    $('#chat-content').scrollTop($('#chat-content')[0].scrollHeight);
}

// Get CSRF token for Django AJAX requests
function getCSRFToken() {
    return document.cookie.split('; ')
        .find(row => row.startsWith('csrftoken'))
        ?.split('=')[1];
}
