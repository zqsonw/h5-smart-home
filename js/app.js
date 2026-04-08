// H5 智能家居应用主逻辑
document.addEventListener('DOMContentLoaded', function() {
    
    // ========== 底部 Tab 切换 ==========
    const tabItems = document.querySelectorAll('.tab-item');
    const pages = document.querySelectorAll('.page');
    
    tabItems.forEach(tab => {
        tab.addEventListener('click', function() {
            const targetPage = this.dataset.page;
            
            // 切换 Tab 激活状态
            tabItems.forEach(t => t.classList.remove('active'));
            this.classList.add('active');
            
            // 切换页面显示
            pages.forEach(page => {
                page.classList.remove('active');
                if (page.id === `page-${targetPage}`) {
                    page.classList.add('active');
                }
            });
            
            // 滚动到顶部
            window.scrollTo(0, 0);
        });
    });
    
    // ========== 首页轮播图 ==========
    const slides = document.querySelectorAll('.banner-slide');
    const dots = document.querySelectorAll('.dot');
    let currentSlide = 0;
    let slideInterval;
    
    function showSlide(index) {
        slides.forEach((slide, i) => {
            slide.classList.toggle('active', i === index);
        });
        dots.forEach((dot, i) => {
            dot.classList.toggle('active', i === index);
        });
        currentSlide = index;
    }
    
    function nextSlide() {
        const next = (currentSlide + 1) % slides.length;
        showSlide(next);
    }
    
    // 自动轮播
    function startSlideShow() {
        slideInterval = setInterval(nextSlide, 3000);
    }
    
    function stopSlideShow() {
        clearInterval(slideInterval);
    }
    
    // 点击小圆点切换
    dots.forEach((dot, index) => {
        dot.addEventListener('click', () => {
            stopSlideShow();
            showSlide(index);
            startSlideShow();
        });
    });
    
    // 启动轮播
    if (slides.length > 0) {
        startSlideShow();
    }
    
    // ========== 智能场景开关 ==========
    const sceneSwitches = document.querySelectorAll('.scene-switch');
    
    sceneSwitches.forEach(switchEl => {
        switchEl.addEventListener('click', function() {
            const switchBtn = this.querySelector('.switch');
            switchBtn.classList.toggle('active');
            
            // 切换背景色
            if (switchBtn.classList.contains('active')) {
                this.style.background = '#667eea';
            } else {
                this.style.background = '#ddd';
            }
        });
    });
    
    // ========== FAQ 展开/收起 ==========
    const faqItems = document.querySelectorAll('.faq-item');
    
    faqItems.forEach(item => {
        const question = item.querySelector('.faq-question');
        
        question.addEventListener('click', function() {
            // 关闭其他已展开的
            faqItems.forEach(otherItem => {
                if (otherItem !== item && otherItem.classList.contains('active')) {
                    otherItem.classList.remove('active');
                }
            });
            
            // 切换当前项
            item.classList.toggle('active');
        });
    });
    
    // ========== 产品分类切换 ==========
    const catTabs = document.querySelectorAll('.cat-tab');
    
    catTabs.forEach(tab => {
        tab.addEventListener('click', function() {
            catTabs.forEach(t => t.classList.remove('active'));
            this.classList.add('active');
            
            // 这里可以添加筛选产品的逻辑
            console.log('切换到分类:', this.textContent);
        });
    });
    
    // ========== 快捷入口点击 ==========
    const entryItems = document.querySelectorAll('.entry-item');
    
    entryItems.forEach(item => {
        item.addEventListener('click', function() {
            const label = this.querySelector('span').textContent;
            showToast(`即将开放: ${label}`);
        });
    });
    
    // ========== 服务入口点击 ==========
    const serviceItems = document.querySelectorAll('.service-item');
    
    serviceItems.forEach(item => {
        item.addEventListener('click', function() {
            const name = this.querySelector('.service-name').textContent;
            showToast(`即将开放: ${name}`);
        });
    });
    
    // ========== 菜单项点击 ==========
    const menuItems = document.querySelectorAll('.menu-item');
    
    menuItems.forEach(item => {
        item.addEventListener('click', function() {
            const name = this.querySelector('.menu-name').textContent;
            if (name === '关于我们') {
                showToast('智慧家居 v1.0\n让科技温暖生活');
            } else {
                showToast(`即将开放: ${name}`);
            }
        });
    });
    
    // ========== 购买按钮点击 ==========
    const buyButtons = document.querySelectorAll('.btn-buy');
    
    buyButtons.forEach(btn => {
        btn.addEventListener('click', function(e) {
            e.stopPropagation();
            const productName = this.closest('.product-info').querySelector('.product-title').textContent;
            showToast(`已加入购物车: ${productName}`);
        });
    });
    
    // ========== 产品卡片点击 ==========
    const productCards = document.querySelectorAll('.product-card');
    
    productCards.forEach(card => {
        card.addEventListener('click', function() {
            const name = this.querySelector('.product-name').textContent;
            showToast(`查看详情: ${name}`);
        });
    });
    
    // ========== 用户卡片点击 ==========
    const userCard = document.querySelector('.user-card');
    
    if (userCard) {
        userCard.addEventListener('click', function() {
            showToast('请先登录');
        });
    }
    
    // ========== 订单状态点击 ==========
    const statusItems = document.querySelectorAll('.status-item');
    
    statusItems.forEach(item => {
        item.addEventListener('click', function() {
            const name = this.querySelector('.status-name').textContent;
            showToast(`查看${name}`);
        });
    });
    
    // ========== Toast 提示 ==========
    function showToast(message) {
        // 移除已有的 toast
        const existingToast = document.querySelector('.toast');
        if (existingToast) {
            existingToast.remove();
        }
        
        // 创建新的 toast
        const toast = document.createElement('div');
        toast.className = 'toast';
        toast.innerHTML = message.replace(/\n/g, '<br>');
        toast.style.cssText = `
            position: fixed;
            top: 50%;
            left: 50%;
            transform: translate(-50%, -50%);
            background: rgba(0, 0, 0, 0.8);
            color: #fff;
            padding: 15px 25px;
            border-radius: 8px;
            font-size: 14px;
            z-index: 9999;
            text-align: center;
            max-width: 80%;
            line-height: 1.5;
        `;
        
        document.body.appendChild(toast);
        
        // 2秒后自动消失
        setTimeout(() => {
            toast.style.opacity = '0';
            toast.style.transition = 'opacity 0.3s';
            setTimeout(() => toast.remove(), 300);
        }, 2000);
    }
    
    // ========== 触摸滑动优化 ==========
    let touchStartY = 0;
    let touchEndY = 0;
    
    document.addEventListener('touchstart', function(e) {
        touchStartY = e.changedTouches[0].screenY;
    }, false);
    
    document.addEventListener('touchend', function(e) {
        touchEndY = e.changedTouches[0].screenY;
    }, false);
    
    // ========== 防止双击缩放 ==========
    let lastTouchEnd = 0;
    document.addEventListener('touchend', function(e) {
        const now = Date.now();
        if (now - lastTouchEnd <= 300) {
            e.preventDefault();
        }
        lastTouchEnd = now;
    }, false);
    
    // ========== 页面可见性变化时暂停/恢复轮播 ==========
    document.addEventListener('visibilitychange', function() {
        if (document.hidden) {
            stopSlideShow();
        } else {
            startSlideShow();
        }
    });
    
    console.log('🏠 智慧家居 H5 应用已启动');
});
