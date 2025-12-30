// ===== 深色模式切換功能 =====
document.addEventListener('DOMContentLoaded', function() {
    const themeToggle = document.getElementById('themeToggle');
    const htmlElement = document.documentElement;
    const themeIcon = document.querySelector('.theme-icon');

    // 檢查本地存儲中的主題設置
    const savedTheme = localStorage.getItem('theme');
    const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;

    // 根據保存的設置或系統偏好設置初始主題
    if (savedTheme) {
        if (savedTheme === 'dark') {
            htmlElement.classList.add('dark-mode');
            themeIcon.textContent = '☀️';
        } else {
            htmlElement.classList.remove('dark-mode');
            themeIcon.textContent = '🌙';
        }
    } else if (prefersDark) {
        htmlElement.classList.add('dark-mode');
        themeIcon.textContent = '☀️';
    }

    // 切換按鈕點擊事件
    themeToggle.addEventListener('click', function() {
        if (htmlElement.classList.contains('dark-mode')) {
            // 切換為淺色模式
            htmlElement.classList.remove('dark-mode');
            localStorage.setItem('theme', 'light');
            themeIcon.textContent = '🌙';
        } else {
            // 切換為深色模式
            htmlElement.classList.add('dark-mode');
            localStorage.setItem('theme', 'dark');
            themeIcon.textContent = '☀️';
        }
    });
});

// ===== 平滑滾動功能 =====
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
        const href = this.getAttribute('href');
        
        // 如果href只是"#"，不處理
        if (href === '#') return;

        e.preventDefault();
        const target = document.querySelector(href);
        
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// ===== 導航活動狀態更新 =====
function updateActiveNav() {
    const currentPage = window.location.pathname.split('/').pop() || 'index.html';
    const navLinks = document.querySelectorAll('.nav a');

    navLinks.forEach(link => {
        const href = link.getAttribute('href');
        if (href === currentPage || (currentPage === '' && href === 'index.html')) {
            link.classList.add('active');
        } else {
            link.classList.remove('active');
        }
    });
}

// 初始化活動導航狀態
document.addEventListener('DOMContentLoaded', updateActiveNav);

// ===== 專案過濾功能 =====
document.addEventListener('DOMContentLoaded', function() {
    const filterButtons = document.querySelectorAll('.filter-btn');
    const projectCards = document.querySelectorAll('.project-card-large');

    if (filterButtons.length > 0 && projectCards.length > 0) {
        filterButtons.forEach(button => {
            button.addEventListener('click', function() {
                const filterValue = this.getAttribute('data-filter');

                // 移除所有按鈕的active類
                filterButtons.forEach(btn => btn.classList.remove('active'));
                // 添加點擊按鈕的active類
                this.classList.add('active');

                // 過濾項目
                projectCards.forEach(card => {
                    const cardCategory = card.getAttribute('data-category');

                    if (filterValue === 'all' || cardCategory === filterValue) {
                        card.style.display = 'grid';
                        // 使用淡入動畫
                        setTimeout(() => {
                            card.style.opacity = '1';
                        }, 10);
                    } else {
                        card.style.display = 'none';
                        card.style.opacity = '0';
                    }
                });
            });
        });
    }
});

// ===== 頁面滾動時的Header效果 =====
let lastScrollTop = 0;
const header = document.querySelector('.header');

window.addEventListener('scroll', function() {
    const scrollTop = window.pageYOffset || document.documentElement.scrollTop;

    if (scrollTop > 100) {
        header.style.boxShadow = '0 10px 25px rgba(0, 0, 0, 0.1)';
    } else {
        header.style.boxShadow = '0 4px 6px rgba(0, 0, 0, 0.1)';
    }

    lastScrollTop = scrollTop <= 0 ? 0 : scrollTop;
});

// ===== 淡入淡出動畫 =====
function observeElements() {
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -100px 0px'
    };

    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    const elementsToObserve = document.querySelectorAll(
        '.project-card, .skill-item, .education-item, .about-section'
    );

    elementsToObserve.forEach(element => {
        element.style.opacity = '0';
        element.style.transform = 'translateY(20px)';
        element.style.transition = 'opacity 0.5s ease, transform 0.5s ease';
        observer.observe(element);
    });
}

document.addEventListener('DOMContentLoaded', observeElements);

// ===== 複製功能（用於未來的工具頁面）=====
function copyToClipboard(text) {
    if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(text).then(function() {
            showNotification('複製成功！');
        }).catch(function() {
            fallbackCopy(text);
        });
    } else {
        fallbackCopy(text);
    }
}

function fallbackCopy(text) {
    const textarea = document.createElement('textarea');
    textarea.value = text;
    document.body.appendChild(textarea);
    textarea.select();
    document.execCommand('copy');
    document.body.removeChild(textarea);
    showNotification('複製成功！');
}

// ===== 通知提示 =====
function showNotification(message) {
    const notification = document.createElement('div');
    notification.textContent = message;
    notification.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        background-color: #10b981;
        color: white;
        padding: 1rem 1.5rem;
        border-radius: 0.5rem;
        box-shadow: 0 10px 25px rgba(0, 0, 0, 0.2);
        z-index: 9999;
        animation: slideIn 0.3s ease forwards;
    `;

    document.body.appendChild(notification);

    // 添加動畫CSS
    const style = document.createElement('style');
    style.textContent = `
        @keyframes slideIn {
            from {
                transform: translateX(400px);
                opacity: 0;
            }
            to {
                transform: translateX(0);
                opacity: 1;
            }
        }
        @keyframes slideOut {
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

    // 3秒後移除通知
    setTimeout(function() {
        notification.style.animation = 'slideOut 0.3s ease forwards';
        setTimeout(function() {
            document.body.removeChild(notification);
        }, 300);
    }, 3000);
}

// ===== 表單驗證（為未來的聯絡表單準備）=====
function validateEmail(email) {
    const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return re.test(email);
}

function validateForm(form) {
    const inputs = form.querySelectorAll('input[required], textarea[required]');
    let isValid = true;

    inputs.forEach(input => {
        if (input.value.trim() === '') {
            isValid = false;
            input.style.borderColor = '#ef4444';
        } else if (input.type === 'email' && !validateEmail(input.value)) {
            isValid = false;
            input.style.borderColor = '#ef4444';
        } else {
            input.style.borderColor = '';
        }
    });

    return isValid;
}

// ===== 延遲加載圖片 =====
function lazyLoadImages() {
    const images = document.querySelectorAll('img[data-src]');

    if ('IntersectionObserver' in window) {
        const imageObserver = new IntersectionObserver((entries, observer) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const img = entry.target;
                    img.src = img.dataset.src;
                    img.removeAttribute('data-src');
                    observer.unobserve(img);
                }
            });
        });

        images.forEach(img => imageObserver.observe(img));
    } else {
        // 回退方案
        images.forEach(img => {
            img.src = img.dataset.src;
            img.removeAttribute('data-src');
        });
    }
}

document.addEventListener('DOMContentLoaded', lazyLoadImages);

// ===== 監聽系統主題改變 =====
window.matchMedia('(prefers-color-scheme: dark)').addEventListener('change', e => {
    const htmlElement = document.documentElement;
    const themeIcon = document.querySelector('.theme-icon');
    
    // 如果沒有手動設置主題，跟隨系統設置
    if (!localStorage.getItem('theme')) {
        if (e.matches) {
            htmlElement.classList.add('dark-mode');
            themeIcon.textContent = '☀️';
        } else {
            htmlElement.classList.remove('dark-mode');
            themeIcon.textContent = '🌙';
        }
    }
});

// ===== 隱藏地址欄（移動設備）=====
if (window.innerHeight < 600) {
    window.addEventListener('load', function() {
        window.scrollTo(0, 1);
    });
}

console.log('✨ MyPortfolio JavaScript 已加載');
