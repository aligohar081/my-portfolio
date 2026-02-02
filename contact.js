// ========================================
// CONTACT PAGE JAVASCRIPT
// ========================================

document.addEventListener('DOMContentLoaded', function() {
    
    // ========================================
    // FORM HANDLING
    // ========================================
    
    const contactForm = document.getElementById('contact-form');
    const formMessage = document.getElementById('form-message');
    const btnText = contactForm.querySelector('.btn-text');
    const btnLoading = contactForm.querySelector('.btn-loading');
    
    contactForm.addEventListener('submit', async function(e) {
        e.preventDefault();
        
        // Get form data
        const formData = {
            name: document.getElementById('name').value,
            email: document.getElementById('email').value,
            subject: document.getElementById('subject').value,
            message: document.getElementById('message').value
        };
        
        // Validate form
        if (!validateForm(formData)) {
            return;
        }
        
        // Show loading state
        btnText.style.display = 'none';
        btnLoading.style.display = 'flex';
        contactForm.querySelector('.btn-submit').disabled = true;
        
        // Simulate sending email (replace with actual backend call)
        try {
            // REPLACE THIS WITH YOUR ACTUAL EMAIL SERVICE
            // Example: EmailJS, FormSpree, or your own backend
            
            await simulateEmailSend(formData);
            
            // Success
            showMessage('Thank you! Your message has been sent successfully. I\'ll get back to you soon!', 'success');
            contactForm.reset();
            
        } catch (error) {
            // Error
            showMessage('Oops! Something went wrong. Please try again or email me directly.', 'error');
        } finally {
            // Reset button state
            btnText.style.display = 'inline';
            btnLoading.style.display = 'none';
            contactForm.querySelector('.btn-submit').disabled = false;
        }
    });
    
    // ========================================
    // FORM VALIDATION
    // ========================================
    
    function validateForm(data) {
        let isValid = true;
        
        // Clear previous errors
        document.querySelectorAll('.form-group').forEach(group => {
            group.classList.remove('error');
            const errorMsg = group.querySelector('.error-message');
            if (errorMsg) errorMsg.remove();
        });
        
        // Name validation
        if (data.name.trim().length < 2) {
            showFieldError('name', 'Please enter a valid name');
            isValid = false;
        }
        
        // Email validation
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(data.email)) {
            showFieldError('email', 'Please enter a valid email address');
            isValid = false;
        }
        
        // Subject validation
        if (!data.subject) {
            showFieldError('subject', 'Please select a subject');
            isValid = false;
        }
        
        // Message validation
        if (data.message.trim().length < 10) {
            showFieldError('message', 'Please enter a message (minimum 10 characters)');
            isValid = false;
        }
        
        return isValid;
    }
    
    function showFieldError(fieldId, message) {
        const field = document.getElementById(fieldId);
        const formGroup = field.closest('.form-group');
        formGroup.classList.add('error');
        
        const errorMsg = document.createElement('span');
        errorMsg.className = 'error-message';
        errorMsg.textContent = message;
        formGroup.appendChild(errorMsg);
    }
    
    function showMessage(message, type) {
        formMessage.textContent = message;
        formMessage.className = `form-message ${type}`;
        formMessage.style.display = 'block';
        
        // Auto hide after 5 seconds
        setTimeout(() => {
            formMessage.style.display = 'none';
        }, 5000);
    }
    
    // ========================================
    // SIMULATE EMAIL SEND (REPLACE WITH REAL SERVICE)
    // ========================================
    
    function simulateEmailSend(data) {
        return new Promise((resolve, reject) => {
            // Simulate API call delay
            setTimeout(() => {
                console.log('Form data:', data);
                
                // Simulate 90% success rate
                if (Math.random() > 0.1) {
                    resolve();
                } else {
                    reject(new Error('Failed to send'));
                }
            }, 2000);
        });
    }
    
    // ========================================
    // REAL-TIME VALIDATION
    // ========================================
    
    const formInputs = contactForm.querySelectorAll('.form-input');
    formInputs.forEach(input => {
        input.addEventListener('blur', function() {
            const formGroup = this.closest('.form-group');
            formGroup.classList.remove('error');
            const errorMsg = formGroup.querySelector('.error-message');
            if (errorMsg) errorMsg.remove();
        });
    });
    
    // ========================================
    // FAQ ACCORDION
    // ========================================
    
    const faqItems = document.querySelectorAll('.faq-item');
    
    faqItems.forEach(item => {
        const question = item.querySelector('.faq-question');
        
        question.addEventListener('click', () => {
            // Close other items
            faqItems.forEach(otherItem => {
                if (otherItem !== item && otherItem.classList.contains('active')) {
                    otherItem.classList.remove('active');
                }
            });
            
            // Toggle current item
            item.classList.toggle('active');
        });
    });
    
    // ========================================
    // COPY EMAIL ON CLICK
    // ========================================
    
    const emailElements = document.querySelectorAll('.contact-card p');
    emailElements.forEach(el => {
        if (el.textContent.includes('@')) {
            el.style.cursor = 'pointer';
            el.title = 'Click to copy email';
            
            el.addEventListener('click', () => {
                const email = el.textContent.trim();
                navigator.clipboard.writeText(email).then(() => {
                    showNotification('Email copied to clipboard!');
                });
            });
        }
    });
    
    // ========================================
    // NOTIFICATION SYSTEM
    // ========================================
    
    function showNotification(message, type = 'success') {
        const notification = document.createElement('div');
        notification.className = `notification notification-${type}`;
        notification.textContent = message;
        
        notification.style.cssText = `
            position: fixed;
            bottom: 30px;
            right: 30px;
            padding: 16px 24px;
            border-radius: 8px;
            box-shadow: var(--shadow-lg);
            z-index: 10000;
            animation: slideInRight 0.3s ease;
            font-weight: 500;
            ${type === 'success' ? 
                'background: var(--primary-color); color: white;' : 
                'background: #ef4444; color: white;'}
        `;
        
        document.body.appendChild(notification);
        
        setTimeout(() => {
            notification.style.animation = 'slideOutRight 0.3s ease';
            setTimeout(() => notification.remove(), 300);
        }, 3000);
    }
    
    // ========================================
    // INTEGRATE WITH EMAIL SERVICES
    // ========================================
    
    /*
    // EXAMPLE: EmailJS Integration
    // Uncomment and configure with your EmailJS credentials
    
    contactForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        emailjs.sendForm('YOUR_SERVICE_ID', 'YOUR_TEMPLATE_ID', this)
            .then(function() {
                showMessage('Message sent successfully!', 'success');
                contactForm.reset();
            }, function(error) {
                showMessage('Failed to send message. Please try again.', 'error');
                console.error('EmailJS error:', error);
            });
    });
    */
    
    /*
    // EXAMPLE: FormSpree Integration
    // Replace form action attribute with:
    // <form action="https://formspree.io/f/YOUR_FORM_ID" method="POST">
    */
    
    /*
    // EXAMPLE: Custom Backend API
    
    async function sendEmail(data) {
        const response = await fetch('YOUR_API_ENDPOINT', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify(data)
        });
        
        if (!response.ok) {
            throw new Error('Failed to send email');
        }
        
        return response.json();
    }
    */
    
});

// ========================================
// ANIMATION STYLES
// ========================================

const style = document.createElement('style');
style.textContent = `
    @keyframes slideInRight {
        from {
            transform: translateX(400px);
            opacity: 0;
        }
        to {
            transform: translateX(0);
            opacity: 1;
        }
    }
    
    @keyframes slideOutRight {
        from {
            transform: translateX(0);
            opacity: 1;
        }
        to {
            transform: translateX(400px);
            opacity: 0;
        }
    }
`;
document.head.appendChild(style);