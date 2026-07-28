/* 版本:beta_7.17.1*/
function ani_home(page) {
    if(page !== "home"){
        $("#project,#support,#about,#news,#findour,#footer").fadeOut(500);
        setTimeout(function(){$("#home,#findour,#footer").fadeIn(500);},500);
        ani_off();
        screen = "home";
    }
}

function ani_project(page) {
    if(page !== "project"){
        $("#home,#support,#about,#news,#findour,#footer").fadeOut(500);
        setTimeout(function(){$("#project,#findour,#footer").fadeIn(500);},500);
        ani_off();
        screen = "project";
    }
}

function ani_support(page) {
    if(page !== "support"){
        $("#home,#project,#about,#news,#findour,#footer").fadeOut(500);
        setTimeout(function(){$("#support,#findour,#footer").fadeIn(500);},500);
        ani_off();
        screen = "support";
    }
}

function ani_about(page) {
    if(page !== "about"){
        $("#home,#project,#support,#news,#findour,#footer").fadeOut(500);
        setTimeout(function(){$("#about,#findour,#footer").fadeIn(500);},500);
        ani_off();
        screen = "about";
    }
}

function ani_news(page) {
    if(page !== "news"){
        $("#home,#project,#support,#about,#about,#findour,#footer").fadeOut(500);
        setTimeout(function(){$("#news,#findour,#footer").fadeIn(500);},500);
        ani_off();
        screen = "news";
    }
}

// 禁用右键菜单
document.addEventListener('contextmenu', function(e) {
    e.preventDefault();
});

// 禁用文字选择
document.addEventListener('selectstart', function(e) {
    e.preventDefault();
});

// 检测开发者工具打开 - 温和防护
(function() {
    // 检测窗口大小变化（开发者工具弹出时触发）
    let devtoolsOpen = false;
    setInterval(function() {
        const widthDiff = window.outerWidth - window.innerWidth;
        const heightDiff = window.outerHeight - window.innerHeight;
        if (widthDiff > 100 || heightDiff > 100) {
            if (!devtoolsOpen) {
                devtoolsOpen = true;
                alert('请关闭开发者工具以获得最佳体验');
            }
            window.location.reload();
        } else {
            devtoolsOpen = false;
        }
    }, 2000);
})();

// 禁用console对象（仅禁用在生产环境）
(function() {
    if (window.location.hostname !== 'localhost' && window.location.hostname !== '127.0.0.1') {
        const noop = function() {};
        const methods = ['log', 'warn', 'info', 'error', 'debug', 'table', 'group', 'groupCollapsed', 'groupEnd'];
        methods.forEach(function(method) {
            console[method] = noop;
        });
    }
})();

// 检测F12和开发者工具快捷键并阻止
document.addEventListener('keydown', function(e) {
    if (e.key === 'F12' || 
        (e.ctrlKey && e.shiftKey && e.key === 'I') || 
        (e.ctrlKey && e.shiftKey && e.key === 'J') ||
        (e.ctrlKey && e.shiftKey && e.key === 'C') ||
        (e.ctrlKey && e.key === 'U') ||
        (e.ctrlKey && e.shiftKey && e.key === 'S')) {
        e.preventDefault();
        return false;
    }
});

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

// 导航栏自动收起功能
nav.addEventListener('mouseenter', () => {
    if (navLocked) return;
    clearTimeout(timer);
    nav.style.transform = 'translateY(0)';
    nav.style.opacity = '1';
    nav.style.visibility = 'visible';
});

nav.addEventListener('mouseleave', () => {
    if (navLocked) return;
    timer = setTimeout(() => {
        nav.style.transform = 'translateY(-50px)';
        nav.style.opacity = '0';
        ani_off();
    }, 1000);
});

// 页面加载时
window.addEventListener('DOMContentLoaded', () => {
    // 初始化暗黑模式
    const savedTheme = localStorage.getItem('darkMode') === 'true';
    if (savedTheme) {
        document.body.classList.add('dark-mode');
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
            ani_off();
        }, 5000);
    }
});

function ani_on(){
    $("#nav-fold").addClass('open');
};

function ani_off(){
    $("#nav-fold").removeClass('open');
};

// 暗黑模式切换
const themeToggle = document.getElementById('themeToggle');


themeToggle.addEventListener('click', () => {
    const isDarkMode = document.body.classList.toggle('dark-mode');
    localStorage.setItem('darkMode', isDarkMode);
});

function forceReflow(element) {
    return element.offsetHeight;
}

