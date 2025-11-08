// 等待DOM加载完成
document.addEventListener('DOMContentLoaded', function() {
    // 初始化所有功能
    initLoading();
    initNavigation();
    initProgressIndicator();
    initBackToTop();
    initCodeCopy();
    initScrollSpy();
    initResponsiveMenu();
    initAnimations();
});

// 加载动画
function initLoading() {
    const loading = document.getElementById('loading');
    
    // 模拟加载时间
    setTimeout(() => {
        loading.style.opacity = '0';
        setTimeout(() => {
            loading.style.display = 'none';
        }, 500);
    }, 1500);
}

// 导航功能
function initNavigation() {
    const navLinks = document.querySelectorAll('.nav-link');
    const sections = document.querySelectorAll('.content-section');
    
    // 平滑滚动到对应章节
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            
            const targetId = this.getAttribute('href').substring(1);
            const targetSection = document.getElementById(targetId);
            
            if (targetSection) {
                // 计算偏移量（考虑固定导航栏）
                const offsetTop = targetSection.offsetTop - 100;
                
                window.scrollTo({
                    top: offsetTop,
                    behavior: 'smooth'
                });
                
                // 更新活动状态
                updateActiveNav(this);
                
                // 在移动端关闭菜单
                const sidebar = document.getElementById('sidebar');
                if (window.innerWidth <= 768) {
                    sidebar.classList.remove('open');
                }
            }
        });
    });
    
    // 章节滚动监听
    window.addEventListener('scroll', updateActiveNavOnScroll);
}

// 更新活动导航项
function updateActiveNav(activeLink) {
    // 移除所有活动状态
    document.querySelectorAll('.nav-link').forEach(link => {
        link.classList.remove('active');
    });
    
    // 添加活动状态到当前链接
    activeLink.classList.add('active');
}

// 根据滚动位置更新活动导航
function updateActiveNavOnScroll() {
    const sections = document.querySelectorAll('.content-section');
    const navLinks = document.querySelectorAll('.nav-link');
    
    let current = '';
    const scrollPosition = window.scrollY + 150; // 考虑导航栏高度
    
    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.clientHeight;
        
        if (scrollPosition >= sectionTop && scrollPosition < sectionTop + sectionHeight) {
            current = section.getAttribute('id');
        }
    });
    
    navLinks.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href') === `#${current}`) {
            link.classList.add('active');
        }
    });
}

// 进度指示器
function initProgressIndicator() {
    const progressBar = document.getElementById('progressBar');
    const progressText = document.getElementById('progressText');
    
    function updateProgress() {
        const scrollTop = window.pageYOffset;
        const docHeight = document.documentElement.scrollHeight - window.innerHeight;
        const scrollPercent = (scrollTop / docHeight) * 100;
        
        // 更新进度条
        const progressFill = progressBar.querySelector('::after') || progressBar;
        progressBar.style.setProperty('--progress', scrollPercent + '%');
        progressBar.style.background = `linear-gradient(90deg, var(--primary-blue), var(--secondary-blue)) ${scrollPercent}%, var(--light-blue) ${scrollPercent}%`;
        
        // 更新进度文本
        progressText.textContent = `阅读进度: ${Math.round(scrollPercent)}%`;
        
        // 添加进度条填充效果
        const progressFillElement = progressBar.querySelector('.progress-fill') || createProgressFill();
        progressFillElement.style.width = scrollPercent + '%';
    }
    
    function createProgressFill() {
        const fill = document.createElement('div');
        fill.className = 'progress-fill';
        fill.style.cssText = `
            height: 100%;
            background: linear-gradient(90deg, var(--primary-blue), var(--secondary-blue));
            border-radius: 2px;
            transition: width 0.3s ease;
            width: 0%;
        `;
        progressBar.appendChild(fill);
        return fill;
    }
    
    window.addEventListener('scroll', updateProgress);
    updateProgress(); // 初始化
}

// 返回顶部按钮
function initBackToTop() {
    const backToTopBtn = document.getElementById('backToTop');
    
    function toggleBackToTop() {
        if (window.pageYOffset > 300) {
            backToTopBtn.classList.add('visible');
        } else {
            backToTopBtn.classList.remove('visible');
        }
    }
    
    function scrollToTop() {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    }
    
    window.addEventListener('scroll', toggleBackToTop);
    backToTopBtn.addEventListener('click', scrollToTop);
}

// 复制到剪贴板
function copyToClipboard(text) {
    if (navigator.clipboard) {
        navigator.clipboard.writeText(text).catch(err => {
            console.error('复制失败:', err);
            fallbackCopyToClipboard(text);
        });
    } else {
        fallbackCopyToClipboard(text);
    }
}

// 备用复制方法
function fallbackCopyToClipboard(text) {
    const textArea = document.createElement('textarea');
    textArea.value = text;
    textArea.style.position = 'fixed';
    textArea.style.opacity = '0';
    document.body.appendChild(textArea);
    textArea.select();
    
    try {
        document.execCommand('copy');
    } catch (err) {
        console.error('复制失败:', err);
    }
    
    document.body.removeChild(textArea);
}

// 显示复制反馈
function showCopyFeedback(button) {
    const originalText = button.innerHTML;
    button.innerHTML = '<i class="fas fa-check"></i> 已复制';
    button.style.background = 'var(--success)';
    
    setTimeout(() => {
        button.innerHTML = originalText;
        button.style.background = 'var(--primary-blue)';
    }, 2000);
}

// 复制代码函数（供全局使用）
function copyCode(button) {
    const codeBlock = button.closest('.code-example');
    if (codeBlock) {
        const code = codeBlock.querySelector('code');
        if (code) {
            copyToClipboard(code.textContent);
            showCopyFeedback(button);
        }
    }
}

// 代码复制功能
function initCodeCopy() {
    // 为所有代码块添加复制按钮
    const codeBlocks = document.querySelectorAll('.code-example');
    
    codeBlocks.forEach(block => {
        const copyBtn = block.querySelector('.copy-btn');
        if (copyBtn) {
            copyBtn.addEventListener('click', function() {
                const code = block.querySelector('code');
                if (code) {
                    copyToClipboard(code.textContent);
                    showCopyFeedback(this);
                }
            });
        }
    });
}

// 滚动监听
function initScrollSpy() {
    const sections = document.querySelectorAll('.content-section');
    
    const observerOptions = {
        root: null,
        rootMargin: '-20% 0px -70% 0px',
        threshold: 0
    };
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const id = entry.target.getAttribute('id');
                updateActiveNav(document.querySelector(`a[href="#${id}"]`));
            }
        });
    }, observerOptions);
    
    sections.forEach(section => {
        observer.observe(section);
    });
}

// 响应式菜单
function initResponsiveMenu() {
    const navToggle = document.getElementById('navToggle');
    const sidebar = document.getElementById('sidebar');
    
    if (navToggle && sidebar) {
        navToggle.addEventListener('click', function() {
            sidebar.classList.toggle('open');
        });
        
        // 点击外部关闭菜单
        document.addEventListener('click', function(e) {
            if (window.innerWidth <= 768 && 
                !sidebar.contains(e.target) && 
                !navToggle.contains(e.target) &&
                sidebar.classList.contains('open')) {
                sidebar.classList.remove('open');
            }
        });
        
        // 窗口大小改变时处理
        window.addEventListener('resize', function() {
            if (window.innerWidth > 768) {
                sidebar.classList.remove('open');
            }
        });
    }
}

// 动画初始化
function initAnimations() {
    // 为内容卡片添加进入动画
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, observerOptions);
    
    // 观察所有内容卡片
    const contentCards = document.querySelectorAll('.content-card');
    contentCards.forEach(card => {
        card.style.opacity = '0';
        card.style.transform = 'translateY(30px)';
        card.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(card);
    });
}

// 工具函数：节流
function throttle(func, limit) {
    let inThrottle;
    return function() {
        const args = arguments;
        const context = this;
        if (!inThrottle) {
            func.apply(context, args);
            inThrottle = true;
            setTimeout(() => inThrottle = false, limit);
        }
    }
}

// 工具函数：防抖
function debounce(func, wait, immediate) {
    let timeout;
    return function() {
        const context = this, args = arguments;
        const later = function() {
            timeout = null;
            if (!immediate) func.apply(context, args);
        };
        const callNow = immediate && !timeout;
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
        if (callNow) func.apply(context, args);
    };
}

// 通知系统
function showNotification(message, type = 'success') {
    const notification = document.createElement('div');
    notification.className = `notification ${type}`;
    notification.innerHTML = `
        <div class="notification-content">
            <span>${message}</span>
            <button class="notification-close" onclick="this.parentElement.parentElement.remove()">
                <i class="fas fa-times"></i>
            </button>
        </div>
    `;
    
    document.body.appendChild(notification);
    
    // 显示动画
    setTimeout(() => {
        notification.classList.add('show');
    }, 100);
    
    // 自动隐藏
    setTimeout(() => {
        notification.classList.remove('show');
        setTimeout(() => {
            if (notification.parentElement) {
                notification.remove();
            }
        }, 300);
    }, 3000);
}

// 搜索功能
function initSearch() {
    const searchInput = document.getElementById('searchInput');
    if (!searchInput) return;
    
    const searchResults = document.getElementById('searchResults');
    const contentSections = document.querySelectorAll('.content-section');
    
    function performSearch(query) {
        if (query.length < 2) {
            hideSearchResults();
            return;
        }
        
        const results = [];
        const lowerQuery = query.toLowerCase();
        
        contentSections.forEach(section => {
            const title = section.querySelector('h2')?.textContent || '';
            const content = section.textContent.toLowerCase();
            
            if (content.includes(lowerQuery)) {
                const snippet = extractSnippet(content, lowerQuery);
                results.push({
                    title: title,
                    snippet: snippet,
                    id: section.id
                });
            }
        });
        
        displaySearchResults(results);
    }
    
    function extractSnippet(content, query) {
        const index = content.indexOf(query);
        const start = Math.max(0, index - 50);
        const end = Math.min(content.length, index + query.length + 50);
        return content.substring(start, end).replace(query, `<mark>${query}</mark>`);
    }
    
    function displaySearchResults(results) {
        if (!searchResults) return;
        
        if (results.length === 0) {
            searchResults.innerHTML = '<div class="no-results">未找到相关内容</div>';
        } else {
            searchResults.innerHTML = results.map(result => `
                <div class="search-result" onclick="scrollToSection('${result.id}')">
                    <h4>${result.title}</h4>
                    <p>${result.snippet}</p>
                </div>
            `).join('');
        }
        
        searchResults.style.display = 'block';
    }
    
    function hideSearchResults() {
        if (searchResults) {
            searchResults.style.display = 'none';
        }
    }
    
    function scrollToSection(id) {
        const section = document.getElementById(id);
        if (section) {
            section.scrollIntoView({ behavior: 'smooth' });
            hideSearchResults();
        }
    }
    
    // 绑定搜索事件
    searchInput.addEventListener('input', debounce((e) => {
        performSearch(e.target.value);
    }, 300));
    
    // 点击外部隐藏结果
    document.addEventListener('click', (e) => {
        if (!searchInput.contains(e.target) && !searchResults?.contains(e.target)) {
            hideSearchResults();
        }
    });
}

// 主题切换
function initThemeToggle() {
    const themeToggle = document.getElementById('themeToggle');
    if (!themeToggle) return;
    
    const currentTheme = localStorage.getItem('theme') || 'light';
    document.documentElement.setAttribute('data-theme', currentTheme);
    
    themeToggle.addEventListener('click', function() {
        const currentTheme = document.documentElement.getAttribute('data-theme');
        const newTheme = currentTheme === 'light' ? 'dark' : 'light';
        
        document.documentElement.setAttribute('data-theme', newTheme);
        localStorage.setItem('theme', newTheme);
        
        // 更新图标
        const icon = this.querySelector('i');
        icon.className = newTheme === 'light' ? 'fas fa-moon' : 'fas fa-sun';
    });
}

// 打印功能
function initPrint() {
    const printBtn = document.getElementById('printBtn');
    if (!printBtn) return;
    
    printBtn.addEventListener('click', function() {
        window.print();
    });
}

// 分享功能
function initShare() {
    const shareBtns = document.querySelectorAll('.share-btn');
    
    shareBtns.forEach(btn => {
        btn.addEventListener('click', function() {
            const url = window.location.href;
            const title = document.title;
            
            if (navigator.share) {
                navigator.share({
                    title: title,
                    url: url
                });
            } else {
                // 备用分享方法
                copyToClipboard(url);
                showNotification('链接已复制到剪贴板', 'success');
            }
        });
    });
}

// 书签功能
function initBookmark() {
    const bookmarkBtns = document.querySelectorAll('.bookmark-btn');
    
    bookmarkBtns.forEach(btn => {
        btn.addEventListener('click', function() {
            const sectionId = this.dataset.section;
            const bookmarks = JSON.parse(localStorage.getItem('bookmarks') || '[]');
            
            if (bookmarks.includes(sectionId)) {
                // 移除书签
                const index = bookmarks.indexOf(sectionId);
                bookmarks.splice(index, 1);
                this.classList.remove('bookmarked');
                showNotification('已移除书签', 'success');
            } else {
                // 添加书签
                bookmarks.push(sectionId);
                this.classList.add('bookmarked');
                showNotification('已添加书签', 'success');
            }
            
            localStorage.setItem('bookmarks', JSON.stringify(bookmarks));
        });
    });
}

// 字体大小调整
function initFontSize() {
    const decreaseBtn = document.getElementById('fontDecrease');
    const increaseBtn = document.getElementById('fontIncrease');
    const resetBtn = document.getElementById('fontReset');
    
    let currentSize = parseInt(localStorage.getItem('fontSize')) || 16;
    
    function updateFontSize(size) {
        document.documentElement.style.fontSize = size + 'px';
        localStorage.setItem('fontSize', size);
        currentSize = size;
    }
    
    if (decreaseBtn) {
        decreaseBtn.addEventListener('click', () => {
            if (currentSize > 12) {
                updateFontSize(currentSize - 1);
            }
        });
    }
    
    if (increaseBtn) {
        increaseBtn.addEventListener('click', () => {
            if (currentSize < 24) {
                updateFontSize(currentSize + 1);
            }
        });
    }
    
    if (resetBtn) {
        resetBtn.addEventListener('click', () => {
            updateFontSize(16);
        });
    }
    
    // 初始化字体大小
    updateFontSize(currentSize);
}

// 阅读模式
function initReadingMode() {
    const readingModeBtn = document.getElementById('readingModeBtn');
    if (!readingModeBtn) return;
    
    let isReadingMode = localStorage.getItem('readingMode') === 'true';
    
    function toggleReadingMode() {
        isReadingMode = !isReadingMode;
        document.body.classList.toggle('reading-mode', isReadingMode);
        localStorage.setItem('readingMode', isReadingMode);
        
        const icon = readingModeBtn.querySelector('i');
        icon.className = isReadingMode ? 'fas fa-compress' : 'fas fa-expand';
    }
    
    if (isReadingMode) {
        document.body.classList.add('reading-mode');
        const icon = readingModeBtn.querySelector('i');
        icon.className = 'fas fa-compress';
    }
    
    readingModeBtn.addEventListener('click', toggleReadingMode);
}

// 键盘快捷键
function initKeyboardShortcuts() {
    document.addEventListener('keydown', function(e) {
        // Ctrl/Cmd + K: 搜索
        if ((e.ctrlKey || e.metaKey) && e.key === 'k') {
            e.preventDefault();
            const searchInput = document.getElementById('searchInput');
            if (searchInput) {
                searchInput.focus();
            }
        }
        
        // Ctrl/Cmd + Home: 返回顶部
        if ((e.ctrlKey || e.metaKey) && e.key === 'Home') {
            e.preventDefault();
            window.scrollTo({ top: 0, behavior: 'smooth' });
        }
        
        // Ctrl/Cmd + End: 到底部
        if ((e.ctrlKey || e.metaKey) && e.key === 'End') {
            e.preventDefault();
            window.scrollTo({ top: document.body.scrollHeight, behavior: 'smooth' });
        }
        
        // 数字键 1-6: 快速导航到对应章节
        if (e.key >= '1' && e.key <= '6' && !e.ctrlKey && !e.metaKey) {
            const navLinks = document.querySelectorAll('.nav-link');
            const index = parseInt(e.key) - 1;
            if (navLinks[index]) {
                navLinks[index].click();
            }
        }
    });
}

// 性能监控
function initPerformanceMonitoring() {
    // 监控页面加载性能
    window.addEventListener('load', function() {
        setTimeout(() => {
            const perfData = performance.getEntriesByType('navigation')[0];
            if (perfData) {
                console.log('页面加载性能:', {
                    domContentLoaded: perfData.domContentLoadedEventEnd - perfData.domContentLoadedEventStart,
                    loadComplete: perfData.loadEventEnd - perfData.loadEventStart,
                    totalTime: perfData.loadEventEnd - perfData.fetchStart
                });
            }
        }, 0);
    });
}

// 错误处理
function initErrorHandling() {
    window.addEventListener('error', function(e) {
        console.error('页面错误:', e.error);
        // 可以在这里添加错误报告逻辑
    });
    
    window.addEventListener('unhandledrejection', function(e) {
        console.error('未处理的Promise拒绝:', e.reason);
        // 可以在这里添加错误报告逻辑
    });
}

// 离线检测
function initOfflineDetection() {
    function updateOnlineStatus() {
        if (navigator.onLine) {
            showNotification('网络连接已恢复', 'success');
        } else {
            showNotification('网络连接已断开，部分功能可能受限', 'warning');
        }
    }
    
    window.addEventListener('online', updateOnlineStatus);
    window.addEventListener('offline', updateOnlineStatus);
}

// 导出函数供全局使用
window.copyCode = copyCode;
window.showNotification = showNotification;
window.scrollToSection = function(id) {
    const section = document.getElementById(id);
    if (section) {
        section.scrollIntoView({ behavior: 'smooth' });
    }
};

// 初始化额外功能
document.addEventListener('DOMContentLoaded', function() {
    initSearch();
    initThemeToggle();
    initPrint();
    initShare();
    initBookmark();
    initFontSize();
    initReadingMode();
    initKeyboardShortcuts();
    initPerformanceMonitoring();
    initErrorHandling();
    initOfflineDetection();
});

// PWA支持
if ('serviceWorker' in navigator) {
    window.addEventListener('load', function() {
        navigator.serviceWorker.register('/sw.js')
            .then(function(registration) {
                console.log('ServiceWorker注册成功:', registration.scope);
            })
            .catch(function(error) {
                console.log('ServiceWorker注册失败:', error);
            });
    });
}

// 触摸手势支持
let touchStartY = 0;
let touchEndY = 0;

document.addEventListener('touchstart', function(e) {
    touchStartY = e.changedTouches[0].screenY;
});

document.addEventListener('touchend', function(e) {
    touchEndY = e.changedTouches[0].screenY;
    handleSwipe();
});

function handleSwipe() {
    const swipeThreshold = 50;
    const diff = touchStartY - touchEndY;
    
    if (Math.abs(diff) > swipeThreshold) {
        if (diff > 0) {
            // 向上滑动 - 可以添加相应功能
        } else {
            // 向下滑动 - 可以添加相应功能
        }
    }
}

// 懒加载图片
function initLazyLoading() {
    const images = document.querySelectorAll('img[data-src]');
    
    const imageObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const img = entry.target;
                img.src = img.dataset.src;
                img.classList.remove('lazy');
                imageObserver.unobserve(img);
            }
        });
    });
    
    images.forEach(img => imageObserver.observe(img));
}

// 初始化懒加载
document.addEventListener('DOMContentLoaded', initLazyLoading);