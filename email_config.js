// EmailJS Configuration
const EMAIL_SERVICE_ID = 'service_5yty2v9';
const EMAIL_TEMPLATE_ID = 'template_ushhgbm';
const EMAIL_PUBLIC_KEY = 'nPVe6EDN9hsoHtcm1';

// Initialize EmailJS
(function() {
    emailjs.init(EMAIL_PUBLIC_KEY);
})();

// Function to send delete request notification
function sendDeleteRequestNotification(formData) {
    const templateParams = {
        user_name: formData.userName,
        user_email: formData.userEmail,
        user_id: formData.userId,
        reason: formData.reason,
        request_type: formData.requestType,
        timestamp: new Date().toLocaleString()
    };

    return emailjs.send(EMAIL_SERVICE_ID, EMAIL_TEMPLATE_ID, templateParams);
}

// Form submission handler
document.addEventListener('DOMContentLoaded', function() {
    const form = document.getElementById('deleteForm');
    const messageDiv = document.getElementById('message');

    if(form) {
        form.addEventListener('submit', function(event) {
            event.preventDefault();
            
            // Get form values
            const formData = {
                userName: document.getElementById('userName').value,
                userEmail: document.getElementById('userEmail').value,
                userId: document.getElementById('userId').value,
                reason: document.getElementById('reason').value,
                requestType: document.getElementById('requestType').value
            };
            
            // Show loading message
            messageDiv.innerHTML = '<p class="success-message">Processing your request...</p>';
            
            // Send email notification
            sendDeleteRequestNotification(formData)
                .then(function(response) {
                    console.log('SUCCESS!', response.status, response.text);
                    messageDiv.innerHTML = '<p class="success-message">Delete request submitted successfully! You will receive an email confirmation shortly.</p>';
                    form.reset();
                })
                .catch(function(error) {
                    console.log('FAILED...', error);
                    messageDiv.innerHTML = '<p class="error-message">Failed to submit request. Please try again.</p>';
                });
        });
    }
});