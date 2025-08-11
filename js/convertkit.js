// ConvertKit Integration for Newsletter Signup

class ConvertKitIntegration {
    constructor(formId, apiKey, formId) {
        this.formId = formId;
        this.apiKey = apiKey;
        this.formId = formId;
        this.endpoint = `https://api.convertkit.com/v3/forms/${formId}/subscribe`;
    }

    // Initialize the integration
    init() {
        const form = document.getElementById(this.formId);
        if (form) {
            form.addEventListener('submit', this.handleSubmit.bind(this));
        }
    }

    // Handle form submission
    async handleSubmit(e) {
        e.preventDefault();
        
        const form = e.target;
        const email = form.querySelector('input[type="email"]').value;
        const submitButton = form.querySelector('button[type="submit"]');
        const originalText = submitButton.textContent;
        
        // Show loading state
        submitButton.textContent = 'Subscribing...';
        submitButton.disabled = true;
        
        try {
            const response = await this.subscribe(email);
            
            if (response.ok) {
                this.showSuccess('Successfully subscribed to the newsletter!');
                form.reset();
            } else {
                throw new Error('Subscription failed');
            }
        } catch (error) {
            console.error('ConvertKit subscription error:', error);
            this.showError('Failed to subscribe. Please try again.');
        } finally {
            // Reset button
            submitButton.textContent = originalText;
            submitButton.disabled = false;
        }
    }

    // Subscribe to ConvertKit
    async subscribe(email) {
        const data = {
            api_key: this.apiKey,
            email: email
        };

        return fetch(this.endpoint, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify(data)
        });
    }

    // Show success message
    showSuccess(message) {
        this.showNotification(message, 'success');
    }

    // Show error message
    showError(message) {
        this.showNotification(message, 'error');
    }

    // Show notification
    showNotification(message, type = 'info') {
        // Remove existing notifications
        const existingNotification = document.querySelector('.convertkit-notification');
        if (existingNotification) {
            existingNotification.remove();
        }
        
        // Create notification element
        const notification = document.createElement('div');
        notification.className = `convertkit-notification convertkit-notification-${type}`;
        notification.textContent = message;
        
        // Add styles
        notification.style.cssText = `
            position: fixed;
            top: 20px;
            right: 20px;
            padding: 1rem 1.5rem;
            border-radius: 0.5rem;
            color: white;
            font-weight: 500;
            z-index: 1000;
            animation: slideIn 0.3s ease-out;
            box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
        `;
        
        // Set background color based on type
        if (type === 'success') {
            notification.style.backgroundColor = '#10b981';
        } else if (type === 'error') {
            notification.style.backgroundColor = '#ef4444';
        } else {
            notification.style.backgroundColor = '#3b82f6';
        }
        
        // Add to page
        document.body.appendChild(notification);
        
        // Remove after 3 seconds
        setTimeout(() => {
            notification.style.animation = 'slideOut 0.3s ease-in';
            setTimeout(() => {
                if (notification.parentNode) {
                    notification.remove();
                }
            }, 300);
        }, 3000);
    }
}

// Initialize ConvertKit integration when DOM is loaded
document.addEventListener('DOMContentLoaded', function() {
    // Example usage - replace with your actual ConvertKit credentials
    const convertKit = new ConvertKitIntegration(
        'newsletter-form', // Form ID
        'your-api-key-here', // API Key
        'your-form-id-here' // ConvertKit Form ID
    );
    
    // Only initialize if the form exists
    if (document.getElementById('newsletter-form')) {
        convertKit.init();
    }
});

// Export for use in other files
if (typeof module !== 'undefined' && module.exports) {
    module.exports = ConvertKitIntegration;
} 