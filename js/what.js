document.querySelectorAll('.service img').forEach(icon => {
    icon.addEventListener('click', function(event) {
        event.stopPropagation(); // Prevent event from bubbling to parent elements
        const serviceDiv = this.closest('.service'); // Get the parent .service div
        const targetId = serviceDiv.getAttribute('data-target'); // Get target section ID
        window.location.href = `what.html${targetId}`; // Navigate to target section in what.html
    });
});

window.addEventListener('load', () => {
    document.body.classList.add('fade-in');
});