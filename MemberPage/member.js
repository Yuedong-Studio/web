// 版本: beta_7.17.1 - 成员页面共享脚本

// 导航栏锁定/解锁功能
const nav = document.getElementById('mainNav');
let timer;
let navLocked = localStorage.getItem('navLocked') === 'true';

// 更新锁按钮状态
function updateLockButton() {
    const lockBtn = document.getElementById('navLockToggle');
    if (lockBtn) {
        if (navLocked) {
            lockBtn.classList.add('locked');
            lockBtn.title = '解锁导航栏';
        } else {
            lockBtn.classList.remove('locked');
            lockBtn.title = '锁定导航栏';
        }
    }
}

// 应用导航栏锁定状态
function applyNavLock() {
    if (navLocked) {
        nav.style.transform = 'translateY(0)';
        nav.style.opacity = '1';
        nav.style.visibility = 'visible';
        clearTimeout(timer);
    }
}

// 切换锁定状态
function toggleNavLock() {
    navLocked = !navLocked;
    localStorage.setItem('navLocked', navLocked);
    updateLockButton();
    applyNavLock();
}

// 鼠标移入时显示导航栏
nav.addEventListener('mouseenter', () => {
    if (navLocked) return;
    clearTimeout(timer);
    nav.style.transform = 'translateY(0)';
    nav.style.opacity = '1';
    nav.style.visibility = 'visible';
});

// 鼠标移出时开始计时隐藏
nav.addEventListener('mouseleave', () => {
    if (navLocked) return;
    timer = setTimeout(() => {
        nav.style.transform = 'translateY(-50px)';
        nav.style.opacity = '0';
    }, 1000);
});

// 页面加载时
window.addEventListener('DOMContentLoaded', () => {
    // 初始化暗黑模式
    const themeToggle = document.getElementById('themeToggle');
    if (themeToggle) {
        const savedTheme = localStorage.getItem('darkMode') === 'true';
        if (savedTheme) {
            document.body.classList.add('dark-mode');
        }

        themeToggle.addEventListener('click', function() {
            const isDarkMode = document.body.classList.toggle('dark-mode');
            localStorage.setItem('darkMode', isDarkMode);
        });
    }

    // 初始化锁按钮
    updateLockButton();
    const lockBtn = document.getElementById('navLockToggle');
    if (lockBtn) {
        lockBtn.addEventListener('click', toggleNavLock);
    }

    // 如果已锁定则保持显示，否则5秒后隐藏
    if (navLocked) {
        nav.style.transform = 'translateY(0)';
        nav.style.opacity = '1';
        nav.style.visibility = 'visible';
    } else {
        nav.style.transform = 'translateY(0)';
        nav.style.opacity = '1';
        nav.style.visibility = 'visible';
        setTimeout(() => {
            nav.style.transform = 'translateY(-50px)';
            nav.style.opacity = '0';
        }, 5000);
    }
});

// 禁用右键菜单
document.addEventListener('contextmenu', function(e) {
    e.preventDefault();
});

// 禁用文字选择
document.addEventListener('selectstart', function(e) {
    e.preventDefault();
});

// 检测F12和开发者工具快捷键并显示提示
document.addEventListener('keydown', function(e) {
    if (e.key === 'F12' || 
        (e.ctrlKey && e.shiftKey && e.key === 'I') || 
        (e.ctrlKey && e.shiftKey && e.key === 'J') ||
        (e.ctrlKey && e.key === 'U')) {
        e.preventDefault();
    }
});
