document.getElementById('magicBtn').addEventListener('click', function() {
    const message = document.getElementById('secretMessage');
    
    // Toggle the hidden class to show/hide the message
    if (message.classList.contains('hidden')) {
        message.classList.remove('hidden');
        this.textContent = 'Hide the Secret';
    } else {
        message.classList.add('hidden');
        this.textContent = 'Click for a Deployment Secret';
    }
});