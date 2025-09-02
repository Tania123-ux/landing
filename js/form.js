// form.js - Contact form validation
document.addEventListener('DOMContentLoaded', function() {
    const contactForm = document.getElementById('contactForm');
    
    if (contactForm) {
        contactForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            // Get form values
            const name = document.getElementById('name').value.trim();
            const email = document.getElementById('email').value.trim();
            const message = document.getElementById('message').value.trim();
            
            // Simple validation
            let isValid = true;
            
            if (name === '') {
                showError('name', 'Name is required');
                isValid = false;
            } else {
                clearError('name');
            }
            
            if (email === '') {
                showError('email', 'Email is required');
                isValid = false;
            } else if (!isValidEmail(email)) {
                showError('email', 'Please enter a valid email');
                isValid = false;
            } else {
                clearError('email');
            }
            
            if (message === '') {
                showError('message', 'Message is required');
                isValid = false;
            } else {
                clearError('message');
            }
            
            // If form is valid, simulate submission
            if (isValid) {
                // In a real application, you would send the data to a server here
                alert('Thank you! Your message has been sent successfully.');
                contactForm.reset();
            }
        });
    }
    
    // Helper function to validate email
    function isValidEmail(email) {
        const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return re.test(email);
    }
    
    // Helper function to show error
    function showError(fieldId, message) {
        const field = document.getElementById(fieldId);
        field.style.borderColor = '#f72585';
        
        // Remove existing error if any
        clearError(fieldId);
        
        // Create error message element
        const errorElement = document.createElement('p');
        errorElement.className = 'error-message';
        errorElement.style.color = '#f72585';
        errorElement.style.fontSize = '0.9rem';
        errorElement.style.marginTop = '5px';
        errorElement.textContent = message;
        
        // Insert after the field
        field.parentNode.appendChild(errorElement);
    }
    
    // Helper function to clear error
    function clearError(fieldId) {
        const field = document.getElementById(fieldId);
        field.style.borderColor = '#e9ecef';
        
        const errorElement = field.parentNode.querySelector('.error-message');
        if (errorElement) {
            errorElement.remove();
        }
    }
});