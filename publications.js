// ========================================
// PUBLICATIONS PAGE FUNCTIONALITY
// ========================================

// Toggle Abstract Read More/Less
function toggleAbstract(button) {
    const abstractContent = button.previousElementSibling;
    const btnText = button.querySelector('.btn-text');
    
    // Toggle expanded class
    abstractContent.classList.toggle('expanded');
    
    // Update button text
    if (abstractContent.classList.contains('expanded')) {
        btnText.textContent = 'Read Less';
    } else {
        btnText.textContent = 'Read More';
    }
}

// Copy DOI to Clipboard
function copyDOI(doi) {
    // Create temporary input element
    const tempInput = document.createElement('input');
    tempInput.value = doi;
    document.body.appendChild(tempInput);
    
    // Select and copy
    tempInput.select();
    tempInput.setSelectionRange(0, 99999); // For mobile devices
    
    try {
        document.execCommand('copy');
        
        // Show success feedback
        showCopyFeedback(event.target);
    } catch (err) {
        console.error('Failed to copy:', err);
        alert('Failed to copy DOI. Please copy manually: ' + doi);
    }
    
    // Remove temporary input
    document.body.removeChild(tempInput);
}

// Show visual feedback when DOI is copied
function showCopyFeedback(button) {
    const originalText = button.innerHTML;
    
    // Change button text temporarily
    button.innerHTML = `
        <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
            <path d="M9 16.17L4.83 12l-1.42 1.41L9 19 21 7l-1.41-1.41L9 16.17z"/>
        </svg>
        Copied!
    `;
    
    button.style.background = 'rgba(16, 185, 129, 0.2)';
    button.style.borderColor = 'rgb(16, 185, 129)';
    button.style.color = 'rgb(16, 185, 129)';
    
    // Reset after 2 seconds
    setTimeout(() => {
        button.innerHTML = originalText;
        button.style.background = '';
        button.style.borderColor = '';
        button.style.color = '';
    }, 2000);
}

// Animate elements on scroll
function animateOnScroll() {
    const elements = document.querySelectorAll('[data-animate]');
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    });
    
    elements.forEach(element => {
        element.style.opacity = '0';
        element.style.transform = 'translateY(30px)';
        element.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(element);
    });
}

// Initialize when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    animateOnScroll();
    
    // Set initial state for all abstracts (collapsed)
    const allAbstracts = document.querySelectorAll('.abstract-content');
    allAbstracts.forEach(abstract => {
        abstract.classList.remove('expanded');
    });
});

// Smooth scroll for anchor links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});