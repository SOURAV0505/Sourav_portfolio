// ===== Draggable Windows =====
document.addEventListener('DOMContentLoaded', () => {
    const windows = document.querySelectorAll('.window');
    const desktopIcons = document.querySelectorAll('.desktop-icon');
    const dockItems = document.querySelectorAll('.dock-item');
    let activeWindow = null;
    let offsetX, offsetY;
    let highestZIndex = 200;

    // Initialize windows
    windows.forEach(win => {
        const titlebar = win.querySelector('.window-titlebar');
        const closeBtn = win.querySelector('.btn-close');
        const minimizeBtn = win.querySelector('.btn-minimize');

        // Make window active on click
        win.addEventListener('mousedown', () => {
            setActiveWindow(win);
        });

        // Dragging
        titlebar.addEventListener('mousedown', (e) => {
            if (e.target.classList.contains('btn-close') || 
                e.target.classList.contains('btn-minimize') || 
                e.target.classList.contains('btn-maximize')) {
                return;
            }
            activeWindow = win;
            setActiveWindow(win);
            offsetX = e.clientX - win.offsetLeft;
            offsetY = e.clientY - win.offsetTop;
            document.addEventListener('mousemove', dragWindow);
            document.addEventListener('mouseup', stopDrag);
        });

        // Close button
        closeBtn.addEventListener('click', () => {
            win.style.animation = 'window-close 0.3s ease forwards';
            setTimeout(() => {
                win.style.display = 'none';
                win.style.animation = '';
            }, 300);
        });

        // Minimize button
        minimizeBtn.addEventListener('click', () => {
            win.style.animation = 'window-minimize 0.3s ease forwards';
            setTimeout(() => {
                win.style.display = 'none';
                win.style.animation = '';
            }, 300);
        });
    });

    function dragWindow(e) {
        if (!activeWindow) return;
        let newX = e.clientX - offsetX;
        let newY = e.clientY - offsetY;
        
        // Constrain to viewport
        newX = Math.max(0, Math.min(newX, window.innerWidth - activeWindow.offsetWidth));
        newY = Math.max(0, Math.min(newY, window.innerHeight - 100 - activeWindow.offsetHeight));
        
        activeWindow.style.left = newX + 'px';
        activeWindow.style.top = newY + 'px';
    }

    function stopDrag() {
        activeWindow = null;
        document.removeEventListener('mousemove', dragWindow);
        document.removeEventListener('mouseup', stopDrag);
    }

    function setActiveWindow(win) {
        windows.forEach(w => w.classList.remove('active'));
        win.classList.add('active');
        highestZIndex++;
        win.style.zIndex = highestZIndex;
    }

    // Open windows from desktop icons
    desktopIcons.forEach(icon => {
        icon.addEventListener('dblclick', () => {
            const windowId = icon.dataset.window;
            const targetWindow = document.getElementById(windowId + '-window');
            if (targetWindow) {
                openWindow(targetWindow);
            }
        });
    });

    // Open windows from dock
    dockItems.forEach(item => {
        item.addEventListener('click', () => {
            const windowId = item.dataset.window;
            const targetWindow = document.getElementById(windowId + '-window');
            if (targetWindow) {
                openWindow(targetWindow);
            }
        });
    });

    function openWindow(win) {
        if (win.style.display === 'none' || !win.style.display) {
            win.style.display = 'block';
            win.style.animation = 'window-open 0.4s cubic-bezier(0.34, 1.56, 0.64, 1)';
        }
        setActiveWindow(win);
        
        // Bring to center if off screen
        const rect = win.getBoundingClientRect();
        if (rect.right > window.innerWidth || rect.bottom > window.innerHeight - 100) {
            win.style.left = (window.innerWidth - win.offsetWidth) / 2 + 'px';
            win.style.top = (window.innerHeight - win.offsetHeight - 100) / 2 + 'px';
        }
    }

    // ===== Clock =====
    function updateClock() {
        const now = new Date();
        const hours = String(now.getHours()).padStart(2, '0');
        const minutes = String(now.getMinutes()).padStart(2, '0');
        document.getElementById('clock').textContent = `${hours}:${minutes}`;
    }
    updateClock();
    setInterval(updateClock, 1000);

    // ===== Glitch Effect Enhancement =====
    const glitchElements = document.querySelectorAll('.glitch');
    glitchElements.forEach(el => {
        setInterval(() => {
            el.style.textShadow = `
                ${Math.random() * 4 - 2}px 0 #ff00ff,
                ${Math.random() * 4 - 2}px 0 #00fff7
            `;
            setTimeout(() => {
                el.style.textShadow = '0 0 10px #00fff7, 0 0 20px #00fff7';
            }, 50);
        }, 3000 + Math.random() * 2000);
    });

    // ===== Add window close/minimize animations =====
    const style = document.createElement('style');
    style.textContent = `
        @keyframes window-close {
            to {
                opacity: 0;
                transform: scale(0.8);
            }
        }
        @keyframes window-minimize {
            to {
                opacity: 0;
                transform: translateY(100px) scale(0.5);
            }
        }
    `;
    document.head.appendChild(style);

    // ===== Touch Support for Mobile =====
    windows.forEach(win => {
        const titlebar = win.querySelector('.window-titlebar');
        
        titlebar.addEventListener('touchstart', (e) => {
            const touch = e.touches[0];
            activeWindow = win;
            setActiveWindow(win);
            offsetX = touch.clientX - win.offsetLeft;
            offsetY = touch.clientY - win.offsetTop;
        }, { passive: true });

        document.addEventListener('touchmove', (e) => {
            if (!activeWindow) return;
            const touch = e.touches[0];
            let newX = touch.clientX - offsetX;
            let newY = touch.clientY - offsetY;
            
            newX = Math.max(0, Math.min(newX, window.innerWidth - activeWindow.offsetWidth));
            newY = Math.max(0, Math.min(newY, window.innerHeight - 100 - activeWindow.offsetHeight));
            
            activeWindow.style.left = newX + 'px';
            activeWindow.style.top = newY + 'px';
        }, { passive: true });

        document.addEventListener('touchend', () => {
            activeWindow = null;
        });
    });

    // ===== Start Button Easter Egg =====
    const startButton = document.querySelector('.start-button');
    startButton.addEventListener('click', () => {
        // Open all windows in cascade
        let delay = 0;
        windows.forEach(win => {
            setTimeout(() => {
                openWindow(win);
            }, delay);
            delay += 150;
        });
    });

    // ===== Keyboard Shortcuts =====
    document.addEventListener('keydown', (e) => {
        // ESC to close active window
        if (e.key === 'Escape') {
            const activeWin = document.querySelector('.window.active');
            if (activeWin) {
                activeWin.style.animation = 'window-close 0.3s ease forwards';
                setTimeout(() => {
                    activeWin.style.display = 'none';
                    activeWin.style.animation = '';
                }, 300);
            }
        }
    });
});
