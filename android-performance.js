// Universal Performance Optimizations for ALL devices
// تحسينات شاملة لجميع الأجهزة

(function() {
    'use strict';
    
    // Check all device types
    const isAndroid = /Android/i.test(navigator.userAgent);
    const isWindows = /Windows/i.test(navigator.userAgent);
    const isIOS = /iPad|iPhone|iPod/i.test(navigator.userAgent);
    const isMobile = window.innerWidth <= 768;
    
    console.log('🚀 Universal Performance Optimizations Active');
    console.log('📱 Device Detection - Android:', isAndroid, 'Windows:', isWindows, 'iOS:', isIOS, 'Mobile:', isMobile);
    
    // Force snow effect on ALL devices
    const snowContainer = document.getElementById('snow-bg');
    if (snowContainer) {
        // Force universal snow container visibility
        snowContainer.style.display = 'block';
        snowContainer.style.visibility = 'visible';
        snowContainer.style.opacity = '1';
        snowContainer.style.zIndex = '9999';
        snowContainer.style.webkitTransform = 'translateZ(0)';
        snowContainer.style.transform = 'translateZ(0)';
        
        // Create initial snowflakes for ALL devices
        setTimeout(() => {
            for (let i = 0; i < 3; i++) {
                setTimeout(() => {
                    const snow = document.createElement('span');
                    snow.innerHTML = '❄';
                    snow.style.position = 'absolute';
                    snow.style.left = Math.random() * window.innerWidth + 'px';
                    snow.style.top = '-20px';
                    snow.style.fontSize = '16px';
                    snow.style.opacity = '0.8';
                    snow.style.color = '#ffffff';
                    snow.style.textShadow = '0 0 5px rgba(255,255,255,1)';
                    snow.style.display = 'block';
                    snow.style.visibility = 'visible';
                    snow.style.zIndex = '9999';
                    snow.style.webkitTransform = 'translateZ(0)';
                    snow.style.transform = 'translateZ(0)';
                    snow.style.webkitBackfaceVisibility = 'hidden';
                    snow.style.backfaceVisibility = 'hidden';
                    snow.style.animation = 'snowFall linear 4s';
                    snow.style.webkitAnimation = 'snowFall linear 4s';
                    snow.style.willChange = 'transform';
                    snow.style.webkitTapHighlightColor = 'transparent';
                    
                    snowContainer.appendChild(snow);
                    
                    // Remove after animation
                    setTimeout(() => {
                        if (snow.parentNode) {
                            snow.remove();
                        }
                    }, 4000);
                }, i * 200);
            }
        }, 500);
    }
    
    // Universal timer optimizations
    const originalSetInterval = window.setInterval;
    const originalSetTimeout = window.setTimeout;
    
    window.setInterval = function(callback, delay) {
        // Optimize for all devices
        if (isMobile && delay < 100) {
            delay = Math.max(delay * 2, 100);
        }
        return originalSetInterval.call(this, callback, delay);
    };
    
    window.setTimeout = function(callback, delay) {
        // Optimize for all devices
        if (isMobile && delay < 50) {
            delay = Math.max(delay * 2, 50);
        }
        return originalSetTimeout.call(this, callback, delay);
    };
    
    // Universal requestAnimationFrame optimization
    const originalRAF = window.requestAnimationFrame;
    let rafThrottle = false;
    
    window.requestAnimationFrame = function(callback) {
        if (isMobile && rafThrottle) return;
        rafThrottle = true;
        
        originalRAF.call(this, function() {
            callback();
            rafThrottle = false;
        });
    };
    
    // Universal memory cleanup
    setInterval(() => {
        if (isMobile) {
            // Force garbage collection hint
            if (window.gc) {
                window.gc();
            }
            
            // Clear unused event listeners
            const elements = document.querySelectorAll('[data-universal-optimized]');
            elements.forEach(el => {
                el.removeAttribute('data-universal-optimized');
            });
        }
    }, 30000); // Every 30 seconds
    
    // Universal scroll optimization
    if (isMobile) {
        document.addEventListener('touchmove', function(e) {
            // Reduce scroll events frequency
            if (!this.lastScrollTime) {
                this.lastScrollTime = Date.now();
            }
            
            const now = Date.now();
            if (now - this.lastScrollTime < 16) {
                e.preventDefault();
                return false;
            }
            
            this.lastScrollTime = now;
        }, { passive: false });
    }
    
    console.log('✅ Universal Performance Optimizations Loaded - ALL devices supported');
})();
