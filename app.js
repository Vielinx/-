// ===== Supabase 配置 =====
// 请替换为你自己的 Supabase 项目配置
const SUPABASE_URL = 'https://jcwuxjpmpnvljhzraesk.supabase.co';
const SUPABASE_ANON_KEY = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Impjd3V4anBtcG52bGpoenJhZXNrIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NzcwNDUyNTksImV4cCI6MjA5MjYyMTI1OX0.inr7Q4HdDytl5OOnYzudAR_Aw5tHAaiJtWM59mLMm5A';

// ===== 夸夸文案列表 =====
const PRAISE_TEXTS = [
    "今天也辛苦了,你的坚持宇宙都看在眼里。",
    "每一次记录,都是与自己灵魂的对话。",
    "你的努力,正在悄悄改变着世界。",
    "坚持的你,比想象中更加强大。",
    "今天的你,已经超越了昨天的自己。",
    "每一个当下,都值得被铭记。",
    "你的坚持,是最美的风景。",
    "成长的路,你走得如此优雅。",
    "记录下的不仅是文字,更是勇气。",
    "你正在书写属于自己的传奇。",
    "今天的努力,是明天的礼物。",
    "你的坚持,让平凡变得不凡。",
    "每一次打卡,都是对自己的承诺。",
    "你比想象中更接近梦想。",
    "今天的你,闪闪发光。",
    "坚持的力量,终将绽放。",
    "你的每一步,都算数。",
    "记录当下,就是拥抱未来。",
    "你的坚持,值得所有美好。",
    "今天又是充实的一天呢。"
];

// ===== 每日标语列表 =====
const DAILY_QUOTES = [
    "天地缓缓，人生漫漫。",
    "事缓则圆",
    "太急是一种很强的负能量",
    "只要最终目的是爱自己，时间流向哪里都没问题。",
    "我毕生所学功课，全是为了更好爱你。",
    "我的感受是我的事实，我为我自己的需求负责。",
    "我现在越发觉得，如果感觉到紧张、羞耻、恐惧，这些都是成长的讯号，说明这一步迈对了。",
    "恐惧也做、迷茫也做、懒惰也做，你可以让一切成为可能。",
    "我恨我爸爸！！！",
    "当一个人能够如此纯粹的专注于当下，毫无疑虑地走过这个世界，生命真是一件赏心乐事。",
    "很多热闹其实供养不了你的生命。",
    "每个人胸口都有个洞，我选择用小猫填满。",
    "不要逃避 去直面他 伤疤才会好",
    "天南地北，我不觉得自己是在漂泊。",
    "你必须开始深爱你自己，爱到别人不爱你你也不会困扰你的程度。",
    "人怎么可以如此有韧性，在一次次我好累中，变成了一次次我可以。",
    "难过的事情要去思考 而不是感受",
    "我尊重你的命运 理解你的局限 无所谓你的行为",
    "用微小的事情感知幸福",
    "小林今天又进步了呢哈哈哈",
    "生活在等着你",
    "遗忘是一种很重要的能力，唯有前进是唯一的真实。",
    "真实自有万均之力."
];

// ===== 全局变量 =====
let lastPraiseIndex = -1; // 记录上次夸夸文案索引,避免重复
let selectedImageFile = null; // 选中的图片文件

// ===== 初始化应用 =====
document.addEventListener('DOMContentLoaded', () => {
    initWelcomePage();
    initCheckinPage();
    initHistoryPage();
    initNavigation();
    initWelcomeModal();
});

// ===== 欢迎弹窗 =====
function initWelcomeModal() {
    const enterBtn = document.getElementById('enter-btn');
    const welcomeModal = document.getElementById('welcome-modal');
    const welcomeCloseBtn = document.getElementById('welcome-close-btn');
    
    // 点击进入按钮显示欢迎弹窗
    enterBtn.addEventListener('click', () => {
        welcomeModal.classList.remove('hidden');
    });
    
    // 点击开始学习按钮关闭弹窗
    welcomeCloseBtn.addEventListener('click', () => {
        welcomeModal.classList.add('hidden');
        document.getElementById('welcome-page').classList.remove('active');
        document.getElementById('main-app').classList.add('active');
    });
}

// ===== 欢迎页功能 =====
function initWelcomePage() {
    // 显示当前日期
    displayCurrentDate();
    
    // 获取并显示金句
    fetchAndDisplayQuote();
    
    // 进入按钮点击事件已移至 initWelcomeModal 函数
}

// 显示当前日期
function displayCurrentDate() {
    const now = new Date();
    const options = { 
        year: 'numeric', 
        month: 'long', 
        day: 'numeric', 
        weekday: 'long' 
    };
    const dateStr = now.toLocaleDateString('zh-CN', options);
    document.getElementById('current-date').textContent = dateStr;
}

// 获取并显示金句
async function fetchAndDisplayQuote() {
    const quoteText = document.getElementById('quote-text');
    const quoteAuthor = document.getElementById('quote-author');
    
    // 检查是否已有当天的缓存金句
    const today = new Date().toDateString();
    const cachedQuote = localStorage.getItem('cachedQuote');
    const cachedDate = localStorage.getItem('cachedQuoteDate');
    
    if (cachedQuote && cachedDate === today) {
        // 使用缓存的金句
        const quote = JSON.parse(cachedQuote);
        quoteText.textContent = quote.text;
        quoteAuthor.textContent = quote.author ? `—— ${quote.author}` : '';
        return;
    }
    
    // 从API获取新金句
    try {
        const response = await fetch('https://uapis.cn/api/v1/saying');
        const data = await response.json();
        
        if (data && data.text) {
            quoteText.textContent = data.text;
            quoteAuthor.textContent = data.author ? `—— ${data.author}` : '';
            
            // 缓存金句和日期
            localStorage.setItem('cachedQuote', JSON.stringify(data));
            localStorage.setItem('cachedQuoteDate', today);
        } else {
            throw new Error('API返回数据格式错误');
        }
    } catch (error) {
        console.error('获取金句失败:', error);
        // 显示兜底文案
        quoteText.textContent = '认识你自己。';
        quoteAuthor.textContent = '—— 苏格拉底';
    }
}

// ===== 打卡页功能 =====
function initCheckinPage() {
    // 设置日期选择器默认值为今天
    const dateInput = document.getElementById('checkin-date');
    dateInput.valueAsDate = new Date();
    
    // 图片上传功能
    const imageUploadArea = document.getElementById('image-upload-area');
    const imageInput = document.getElementById('image-input');
    const imagePreview = document.getElementById('image-preview');
    const uploadPlaceholder = document.getElementById('upload-placeholder');
    const removeImageBtn = document.getElementById('remove-image');
    
    // 点击上传区域
    imageUploadArea.addEventListener('click', () => {
        imageInput.click();
    });
    
    // 选择图片后
    imageInput.addEventListener('change', (e) => {
        const file = e.target.files[0];
        if (file) {
            selectedImageFile = file;
            const reader = new FileReader();
            reader.onload = (e) => {
                imagePreview.src = e.target.result;
                imagePreview.classList.remove('hidden');
                uploadPlaceholder.classList.add('hidden');
                removeImageBtn.classList.remove('hidden');
            };
            reader.readAsDataURL(file);
        }
    });
    
    // 移除图片
    removeImageBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        selectedImageFile = null;
        imageInput.value = '';
        imagePreview.classList.add('hidden');
        uploadPlaceholder.classList.remove('hidden');
        removeImageBtn.classList.add('hidden');
    });
    
    // 提交按钮
    const submitBtn = document.getElementById('submit-btn');
    submitBtn.addEventListener('click', handleSubmit);
}

// 处理提交
async function handleSubmit() {
    const dateInput = document.getElementById('checkin-date');
    const noteInput = document.getElementById('note-input');

    const date = dateInput.value;
    const note = noteInput.value.trim();

    if (!date) {
        alert('请选择日期');
        return;
    }

    if (!note && !selectedImageFile) {
        alert('请至少填写感悟或上传图片');
        return;
    }

    // 显示加载提示
    showLoading();

    try {
        let imageUrl = null;

        // 如果有图片,先上传到 Supabase Storage
        if (selectedImageFile) {
            console.log('开始上传图片:', selectedImageFile.name);
            imageUrl = await uploadImageToSupabase(selectedImageFile);
            console.log('图片上传成功:', imageUrl);
        }

        // 保存记录到数据库
        console.log('开始保存记录:', { date, imageUrl, note });
        await saveMomentToSupabase(date, imageUrl, note);
        console.log('记录保存成功');

        // 隐藏加载提示
        hideLoading();

        // 显示夸夸弹窗
        showPraiseModal();

        // 清空表单
        clearCheckinForm();

    } catch (error) {
        hideLoading();
        console.error('提交失败详情:', error);
        alert(`提交失败: ${error.message || '请检查网络连接和Supabase配置'}`);
    }
}

// 上传图片到 Supabase Storage
async function uploadImageToSupabase(file) {
    // 处理文件名：移除中文字符和特殊字符，只保留字母、数字、下划线、点号、连字符
    const safeName = file.name.replace(/[^a-zA-Z0-9._-]/g, '_');
    const fileName = `${Date.now()}_${safeName}`;

    try {
        // 直接使用文件对象上传,不使用FormData
        const response = await fetch(
            `${SUPABASE_URL}/storage/v1/object/photos/${fileName}`,
            {
                method: 'POST',
                headers: {
                    'apikey': SUPABASE_ANON_KEY,
                    'Authorization': `Bearer ${SUPABASE_ANON_KEY}`,
                    'Content-Type': file.type,
                    'x-upsert': 'true'
                },
                body: file
            }
        );

        if (!response.ok) {
            const errorText = await response.text();
            console.error('图片上传失败:', errorText);
            throw new Error(`图片上传失败: ${response.status} ${response.statusText}`);
        }

        // 返回公开URL
        return `${SUPABASE_URL}/storage/v1/object/public/photos/${fileName}`;
    } catch (error) {
        console.error('上传图片出错:', error);
        throw error;
    }
}
// 保存记录到 Supabase 数据库
async function saveMomentToSupabase(date, imageUrl, note) {
    try {
        const response = await fetch(
            `${SUPABASE_URL}/rest/v1/moments`,
            {
                method: 'POST',
                headers: {
                    'apikey': SUPABASE_ANON_KEY,
                    'Authorization': `Bearer ${SUPABASE_ANON_KEY}`,
                    'Content-Type': 'application/json',
                    'Prefer': 'return=minimal'
                },
                body: JSON.stringify({
                    date: date,
                    image_url: imageUrl,
                    note: note
                })
            }
        );

        if (!response.ok) {
            const errorText = await response.text();
            console.error('保存记录失败:', errorText);
            throw new Error('保存记录失败');
        }
    } catch (error) {
        console.error('保存记录出错:', error);
        throw error;
    }
}

// 清空打卡表单
function clearCheckinForm() {
    const dateInput = document.getElementById('checkin-date');
    const noteInput = document.getElementById('note-input');
    const imagePreview = document.getElementById('image-preview');
    const uploadPlaceholder = document.getElementById('upload-placeholder');
    const removeImageBtn = document.getElementById('remove-image');
    const imageInput = document.getElementById('image-input');
    
    dateInput.valueAsDate = new Date();
    noteInput.value = '';
    selectedImageFile = null;
    imageInput.value = '';
    imagePreview.classList.add('hidden');
    uploadPlaceholder.classList.remove('hidden');
    removeImageBtn.classList.add('hidden');
}

// ===== 历史记录页功能 =====
function initHistoryPage() {
    loadHistoryRecords();
    displayDailyQuote();
}

// 显示每日标语
function displayDailyQuote() {
    const quoteText = document.getElementById('daily-quote-text');
    
    // 根据日期选择标语（每天轮换）
    const today = new Date();
    const dayOfYear = Math.floor((today - new Date(today.getFullYear(), 0, 0)) / (1000 * 60 * 60 * 24));
    const quoteIndex = dayOfYear % DAILY_QUOTES.length;
    
    quoteText.textContent = DAILY_QUOTES[quoteIndex];
}

// 加载历史记录
async function loadHistoryRecords() {
    const container = document.getElementById('history-container');
    
    try {
        const response = await fetch(
            `${SUPABASE_URL}/rest/v1/moments?select=*&order=created_at.desc`,
            {
                headers: {
                    'apikey': SUPABASE_ANON_KEY,
                    'Authorization': `Bearer ${SUPABASE_ANON_KEY}`
                }
            }
        );
        
        if (!response.ok) {
            throw new Error('获取历史记录失败');
        }
        
        const moments = await response.json();
        
        // 更新学习天数
        updateStudyDays(moments);
        
        if (moments.length === 0) {
            // 显示空状态
            container.innerHTML = `
                <div class="empty-state">
                    <div class="empty-state-icon">📖</div>
                    <div class="empty-state-text">尚无铭刻记录</div>
                </div>
            `;
            return;
        }
        
        // 渲染历史记录卡片
        container.innerHTML = moments.map(moment => `
            <div class="history-card">
                <div class="history-date">${formatDate(moment.date)}</div>
                ${moment.image_url ? `
                    <img src="${moment.image_url}" 
                         alt="记录图片" 
                         class="history-image"
                         onclick="openImageViewer('${moment.image_url}')">
                ` : ''}
                ${moment.note ? `<div class="history-note">${escapeHtml(moment.note)}</div>` : ''}
            </div>
        `).join('');
        
    } catch (error) {
        console.error('加载历史记录失败:', error);
        container.innerHTML = `
            <div class="empty-state">
                <div class="empty-state-icon">⚠️</div>
                <div class="empty-state-text">加载失败,请稍后重试</div>
            </div>
        `;
    }
}

// 更新学习天数
function updateStudyDays(moments) {
    const studyDaysCount = document.getElementById('study-days-count');
    
    if (!moments || moments.length === 0) {
        studyDaysCount.textContent = '0';
        return;
    }
    
    // 提取所有日期并去重
    const uniqueDates = new Set();
    moments.forEach(moment => {
        if (moment.date) {
            uniqueDates.add(moment.date);
        }
    });
    
    // 更新显示
    studyDaysCount.textContent = uniqueDates.size;
}

// 格式化日期
function formatDate(dateStr) {
    const date = new Date(dateStr);
    const options = { 
        year: 'numeric', 
        month: 'long', 
        day: 'numeric',
        weekday: 'long'
    };
    return date.toLocaleDateString('zh-CN', options);
}

// HTML转义,防止XSS
function escapeHtml(text) {
    const div = document.createElement('div');
    div.textContent = text;
    return div.innerHTML;
}

// 打开图片查看器
function openImageViewer(imageUrl) {
    const viewer = document.getElementById('image-viewer');
    const viewerImage = document.getElementById('viewer-image');
    
    viewerImage.src = imageUrl;
    viewer.classList.remove('hidden');
}

// 关闭图片查看器
function closeImageViewer() {
    const viewer = document.getElementById('image-viewer');
    viewer.classList.add('hidden');
}

// 图片查看器事件
document.getElementById('viewer-backdrop').addEventListener('click', closeImageViewer);
document.getElementById('viewer-close').addEventListener('click', closeImageViewer);

// ===== 夸夸弹窗功能 =====
function showPraiseModal() {
    const modal = document.getElementById('praise-modal');
    const praiseText = document.getElementById('praise-text');
    
    // 随机选择夸夸文案,避免连续重复
    let randomIndex;
    do {
        randomIndex = Math.floor(Math.random() * PRAISE_TEXTS.length);
    } while (randomIndex === lastPraiseIndex && PRAISE_TEXTS.length > 1);
    
    lastPraiseIndex = randomIndex;
    praiseText.textContent = PRAISE_TEXTS[randomIndex];
    
    // 显示弹窗
    modal.classList.remove('hidden');
    
    // 启动粒子动画
    startParticleAnimation();
}

// 关闭夸夸弹窗
function closePraiseModal() {
    const modal = document.getElementById('praise-modal');
    modal.classList.add('hidden');
}

// 继续前行按钮
document.getElementById('continue-btn').addEventListener('click', () => {
    closePraiseModal();
    // 刷新历史记录
    loadHistoryRecords();
});

// ===== 粒子动画 =====
function startParticleAnimation() {
    const container = document.getElementById('particle-container');
    container.innerHTML = ''; // 清空之前的粒子
    
    // 糖果和音符符号
    const symbols = ['🍬', '🍭', '🍫', '🎵', '🎶', '♪', '♫', '♬', '🌟', '✨'];
    
    // 创建30个粒子
    for (let i = 0; i < 30; i++) {
        const particle = document.createElement('div');
        particle.className = 'particle';
        particle.textContent = symbols[Math.floor(Math.random() * symbols.length)];
        
        // 随机位置（从中心开始）
        particle.style.left = '50%';
        particle.style.top = '50%';
        
        // 随机方向（向四周散落）
        const angle = (Math.random() * 360) * (Math.PI / 180);
        const distance = 100 + Math.random() * 150;
        const tx = Math.cos(angle) * distance;
        const ty = Math.sin(angle) * distance;
        
        particle.style.setProperty('--tx', `${tx}px`);
        particle.style.setProperty('--ty', `${ty}px`);
        
        // 随机大小
        particle.style.fontSize = `${1 + Math.random() * 1.5}rem`;
        
        // 随机延迟
        particle.style.animationDelay = `${Math.random() * 0.5}s`;
        
        container.appendChild(particle);
    }
}

// ===== 导航功能 =====
function initNavigation() {
    const navItems = document.querySelectorAll('.nav-item');
    
    navItems.forEach(item => {
        item.addEventListener('click', () => {
            const targetPage = item.dataset.page;
            
            // 如果点击首页按钮
            if (targetPage === 'welcome-page') {
                // 隐藏主应用
                document.getElementById('main-app').classList.remove('active');
                // 显示欢迎页
                document.getElementById('welcome-page').classList.add('active');
                // 移除所有导航项的active状态
                navItems.forEach(nav => nav.classList.remove('active'));
                return;
            }
            
            // 更新导航状态
            navItems.forEach(nav => nav.classList.remove('active'));
            item.classList.add('active');
            
            // 切换页面
            document.querySelectorAll('.content-page').forEach(page => {
                page.classList.remove('active');
            });
            document.getElementById(targetPage).classList.add('active');
            
            // 如果切换到历史页,刷新记录
            if (targetPage === 'history-page') {
                loadHistoryRecords();
            }
        });
    });
}

// ===== 加载提示 =====
function showLoading() {
    document.getElementById('loading-overlay').classList.remove('hidden');
}

function hideLoading() {
    document.getElementById('loading-overlay').classList.add('hidden');
}
