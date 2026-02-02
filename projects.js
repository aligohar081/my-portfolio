// ========================================
// PROJECTS PAGE JAVASCRIPT
// ========================================

// Video lazy loading and autoplay control
document.addEventListener('DOMContentLoaded', () => {
    const videos = document.querySelectorAll('video');
    
    videos.forEach(video => {
        video.addEventListener('play', () => {
            // Pause other videos when one starts playing
            videos.forEach(otherVideo => {
                if (otherVideo !== video) {
                    otherVideo.pause();
                }
            });
        });
        
        // Add loading state
        video.addEventListener('loadstart', () => {
            video.parentElement.classList.add('loading');
        });
        
        video.addEventListener('loadeddata', () => {
            video.parentElement.classList.remove('loading');
        });
    });
});

// Smooth scroll to project on hash change
if (window.location.hash) {
    setTimeout(() => {
        const element = document.querySelector(window.location.hash);
        if (element) {
            const offsetTop = element.offsetTop - 100;
            window.scrollTo({
                top: offsetTop,
                behavior: 'smooth'
            });
        }
    }, 100);
}

// Progress indicator for video playback
document.querySelectorAll('video').forEach(video => {
    video.addEventListener('timeupdate', () => {
        const progress = (video.currentTime / video.duration) * 100;
        // You can add a progress bar here if needed
        console.log(`Video progress: ${progress.toFixed(2)}%`);
    });
});

// Copy project link functionality
function copyProjectLink(projectId) {
    const url = `${window.location.origin}${window.location.pathname}#${projectId}`;
    
    navigator.clipboard.writeText(url).then(() => {
        // Show success message
        showNotification('Project link copied to clipboard!');
    }).catch(err => {
        console.error('Failed to copy:', err);
    });
}

// Notification helper
function showNotification(message) {
    const notification = document.createElement('div');
    notification.className = 'notification';
    notification.textContent = message;
    notification.style.cssText = `
        position: fixed;
        bottom: 20px;
        right: 20px;
        background: var(--primary-color);
        color: white;
        padding: 16px 24px;
        border-radius: 8px;
        box-shadow: var(--shadow-lg);
        z-index: 10000;
        animation: slideIn 0.3s ease;
    `;
    
    document.body.appendChild(notification);
    
    setTimeout(() => {
        notification.style.animation = 'slideOut 0.3s ease';
        setTimeout(() => notification.remove(), 300);
    }, 3000);
}