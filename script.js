// DOM Elements
const showToast = (message, type = 'success') => {
    let container = document.querySelector('.toast-container');
    if (!container) {
        container = document.createElement('div');
        container.className = 'toast-container';
        document.body.appendChild(container);
    }

    const toast = document.createElement('div');
    toast.className = `toast toast-${type}`;
    
    let icon;
    if (type === 'success') {
        icon = `<img src="assets/CodeBubbyAssets/65_6299/1.svg" alt="Success">`;
    } else if (type === 'error') {
        icon = `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"></circle><line x1="12" y1="8" x2="12" y2="12"></line><line x1="12" y1="16" x2="12.01" y2="16"></line></svg>`;
    } else {
        // Info or default
        icon = `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"></circle><line x1="12" y1="16" x2="12" y2="12"></line><line x1="12" y1="8" x2="12.01" y2="8"></line></svg>`;
    }

    toast.innerHTML = `
        <div class="toast-icon">${icon}</div>
        <div class="toast-text">${message}</div>
        <button class="toast-close" onclick="this.parentElement.remove()">
            <img src="assets/CodeBubbyAssets/65_6299/2.svg" alt="Close">
        </button>
    `;

    container.appendChild(toast);

    // Auto-remove toast
    setTimeout(() => {
        toast.classList.add('hiding');
        setTimeout(() => {
            toast.remove();
            if (container.children.length === 0) {
                container.remove();
            }
        }, 300);
    }, 1000);
};

// Data Management
let records = [
    { id: 1, type: "account", platform: "微信", username: "zzz1234556", password: "password123", tag: "账号密码" },
    { id: 2, type: "account", platform: "QQ", username: "12345678@qq.com", password: "user8888", tag: "账号密码" },
    { id: 3, type: "account", platform: "微信", username: "zzz1234556", password: "discord_pass", tag: "账号密码" },
    { id: 4, type: "account", platform: "微博", username: "一个简单的项目", password: "weibo_pass", tag: "账号密码" },
    { id: 5, type: "account", platform: "Discard", username: "12345678@gmail", password: "admin_secure", tag: "账号密码" },
    { id: 6, type: "single", infoType: "手机号码", label: "个人手机", content: "138 8888 6789" },
    { id: 7, type: "single", infoType: "邮箱", label: "工作邮箱", content: "jeremy@company.com" },
    { id: 8, type: "single", infoType: "身份证", label: "身份证号", content: "110101********1234" }
];
let activeFilter = 'all';

// Main UI Elements
const settingsBtn = document.querySelector('.settings-btn');
const settingsPanel = document.getElementById('settingsPanel');
const creditsInfo = document.querySelector('.credits-info');
const tabs = document.querySelectorAll('.tab');
const navItems = document.querySelectorAll('.nav-item');
const collapseBtn = document.querySelector('.collapse-btn');
const sidebar = document.querySelector('.sidebar');
const langBtns = document.querySelectorAll('.lang-btn');
const historyItems = document.querySelectorAll('.history-item');

// View switching elements
const taskGrid = document.getElementById('taskGrid');
const chatView = document.getElementById('chatView');
const pageHeader = document.querySelector('.page-header');
const contentHeader = document.querySelector('.content-header');

// View Switching Logic
function showView(viewName) {
    if (viewName === 'chat') {
        taskGrid?.classList.add('hidden');
        pageHeader?.classList.add('hidden');
        contentHeader?.classList.add('hidden');
        if (chatView) chatView.style.display = 'flex';
        // Clear active states from nav
        navItems.forEach(i => i.classList.remove('active'));
    } else if (viewName === 'tasks') {
        if (chatView) chatView.style.display = 'none';
        taskGrid?.classList.remove('hidden');
        pageHeader?.classList.remove('hidden');
        contentHeader?.classList.remove('hidden');
        // Ensure 定时任务 is active
        navItems.forEach(i => {
            if (i.querySelector('span')?.textContent === '定时任务') {
                i.classList.add('active');
            } else {
                i.classList.remove('active');
            }
        });
    }
}

// Sidebar Interaction
settingsBtn?.addEventListener('click', (e) => {
    e.stopPropagation();
    settingsPanel.classList.toggle('visible');
});

creditsInfo?.addEventListener('click', (e) => {
    e.stopPropagation();
    settingsPanel.classList.toggle('visible');
});

document.addEventListener('click', (e) => {
    if (settingsPanel && !settingsPanel.contains(e.target) && !settingsBtn?.contains(e.target) && !creditsInfo?.contains(e.target)) {
        settingsPanel.classList.remove('visible');
    }
});

collapseBtn?.addEventListener('click', () => {
    sidebar.classList.toggle('collapsed');
});

langBtns.forEach(btn => {
    btn.addEventListener('click', () => {
        langBtns.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
    });
});

// Navigation logic
navItems.forEach(item => {
    item.addEventListener('click', () => {
        const text = item.querySelector('span')?.textContent;
        if (text === '定时任务') {
            showView('tasks');
            historyItems.forEach(i => i.classList.remove('active'));
        } else {
            navItems.forEach(i => i.classList.remove('active'));
            item.classList.add('active');
            showView('tasks'); // Default back to tasks for now
            historyItems.forEach(i => i.classList.remove('active'));
        }
    });
});

historyItems.forEach(item => {
    item.addEventListener('click', () => {
        historyItems.forEach(i => i.classList.remove('active'));
        item.classList.add('active');
        showView('chat');
    });
});

// Tab Switching (Tasks Page)
tabs.forEach(tab => {
    tab.addEventListener('click', () => {
        tabs.forEach(t => t.classList.remove('active'));
        tab.classList.add('active');
    });
});

// Task Card Interaction
taskGrid?.addEventListener('click', function(e) {
    const card = e.target.closest('.task-card');
    if (card && !e.target.closest('.toggle-switch')) {
        document.querySelectorAll('.task-card').forEach(c => c.classList.remove('active'));
        card.classList.add('active');
    }
});

// Modal Elements
const autoFillBtn = document.getElementById('autoFillBtn');
const modalOverlay = document.getElementById('modalOverlay');
const modalClose = document.getElementById('modalClose');
const autofillTabs = document.querySelectorAll('.autofill-tab');

// Open Modal
autoFillBtn?.addEventListener('click', (e) => {
    e.stopPropagation();
    settingsPanel.classList.remove('visible');
    modalOverlay.classList.add('visible');
});

// Close Modal
modalClose?.addEventListener('click', () => {
    modalOverlay.classList.remove('visible');
});

modalOverlay?.addEventListener('click', (e) => {
    if (e.target === modalOverlay) {
        modalOverlay.classList.remove('visible');
    }
});

document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && modalOverlay?.classList.contains('visible')) {
        modalOverlay.classList.remove('visible');
    }
});

// Tab Switching in Modal
autofillTabs.forEach(tab => {
    tab.addEventListener('click', () => {
        autofillTabs.forEach(t => t.classList.remove('active'));
        tab.classList.add('active');
        activeFilter = tab.dataset.filter;
        renderPasswordList();
    });
});

// List Management
function renderPasswordList() {
    const passwordList = document.getElementById('passwordList');
    if (!passwordList) return;

    const filteredRecords = records.filter(item => {
        if (activeFilter === 'all') return true;
        return item.type === activeFilter;
    });

    if (filteredRecords.length === 0) {
        passwordList.innerHTML = '';
        updatePasswordCount();
        return;
    }

    // 判断当前显示的列头
    const hasAccount = filteredRecords.some(r => r.type === 'account');
    const hasSingle = filteredRecords.some(r => r.type === 'single');

    let headerCols = '';
    if (activeFilter === 'account') {
        headerCols = `
            <div class="pw-th pw-th-name">平台名称</div>
            <div class="pw-th pw-th-account">登录账号</div>
            <div class="pw-th pw-th-tag">标签</div>
            <div class="pw-th"></div>`;
    } else if (activeFilter === 'single') {
        headerCols = `
            <div class="pw-th pw-th-name">信息类型</div>
            <div class="pw-th pw-th-account">内容</div>
            <div class="pw-th pw-th-tag">标签</div>
            <div class="pw-th"></div>`;
    } else {
        headerCols = `
            <div class="pw-th pw-th-name">名称/类型</div>
            <div class="pw-th pw-th-account">账号/内容</div>
            <div class="pw-th pw-th-tag">标签</div>
            <div class="pw-th"></div>`;
    }

    const header = `<div class="pw-tr pw-tr-head">${headerCols}</div>`;

    const rows = filteredRecords.map(item => {
        let avatarHtml, nameText, valueText, tagHtml;

        if (item.type === 'account') {
            const iconConfig = getPlatformIcon(item.platform);
            let avatarContent;
            if (iconConfig.hasLogo && iconConfig.icon) {
                const fallbackInitial = iconConfig.initial || item.platform.charAt(0).toUpperCase();
                const fallbackBg = iconConfig.bg === 'transparent' ? getStableBgColor(item.platform) : iconConfig.bg;
                avatarContent = `<img src="${iconConfig.icon}" alt="${item.platform}" onerror="this.outerHTML='<span class=\\'avatar-initial\\' style=\\'color: #fff; line-height: 36px;\\'>${fallbackInitial}</span>'; this.parentElement.style.background='${fallbackBg}';">`;
            } else {
                avatarContent = `<span class="avatar-initial" style="color: #fff; line-height: 36px;">${iconConfig.initial}</span>`;
            }
            avatarHtml = `<div class="password-avatar" style="background: ${iconConfig.bg}">${avatarContent}</div>`;
            nameText = item.platform;
            valueText = item.username;
            tagHtml = `<span class="password-tag tag-blue">${item.tag || '账号密码'}</span>`;
        } else {
            const iconConfig = getInfoTypeIcon(item.infoType);
            const tagClass = item.tagClass || 'tag-green';
            avatarHtml = `<div class="password-avatar password-avatar-info" style="background: ${iconConfig.bg}"><img src="${iconConfig.icon}" alt="${item.infoType}"></div>`;
            nameText = item.infoType;
            valueText = item.content;
            tagHtml = `<span class="password-tag ${tagClass}">${item.label}</span>`;
        }

        return `
            <div class="pw-tr password-item" data-id="${item.id}">
                <div class="pw-td pw-td-name">
                    ${avatarHtml}
                    <span class="password-name">${nameText}</span>
                </div>
                <div class="pw-td pw-td-account">
                    <span class="password-value">${valueText}</span>
                </div>
                <div class="pw-td pw-td-tag">${tagHtml}</div>
                <div class="pw-td pw-td-actions">
                    <div class="password-actions">
                        <img src="assets/CodeBubbyAssets/1_6616/7.svg" alt="" title="编辑" class="edit-icon">
                        <img src="assets/CodeBubbyAssets/1_6616/8.svg" alt="" title="删除" class="delete-icon">
                    </div>
                </div>
            </div>`;
    }).join('');

    const headerEl = document.getElementById('passwordListHeader');
    if (headerEl) headerEl.innerHTML = header;
    passwordList.innerHTML = `<div class="pw-tbody">${rows}</div>`;

    updatePasswordCount();
}

function updatePasswordCount() {
    const count = records.length;
    const countEl = document.querySelector('.autofill-count');
    if (countEl) {
        countEl.textContent = `已保存${count}条信息，本地硬件级加密储存`;
    }
}

// Form logic
const editOverlay = document.getElementById('editOverlay');
const editCloseBtn = document.getElementById('editCloseBtn');
const editCancel = document.getElementById('editCancel');
const editSubmit = document.getElementById('editSubmit');
const editTabs = document.querySelectorAll('.edit-tab');
const addInfoBtn = document.querySelector('.add-info-btn');
const platformNameInput = document.getElementById('platformName');
const loginAccountInput = document.getElementById('loginAccount');
const loginPasswordInput = document.getElementById('loginPassword');
const accountForm = document.getElementById('accountForm');
const singleForm = document.getElementById('singleForm');
const infoTypeSelect = document.getElementById('infoType');
const labelNameInput = document.getElementById('labelName');
const infoContentInput = document.getElementById('infoContent');
const infoTypeWrapper = document.getElementById('infoTypeWrapper');
const infoTypeDropdown = document.getElementById('infoTypeDropdown');

let editingItem = null;
let currentEditTab = 'account';

infoTypeSelect?.addEventListener('focus', () => {
    infoTypeWrapper?.classList.add('open');
    infoTypeDropdown?.classList.add('show');
});

infoTypeSelect?.addEventListener('click', (e) => {
    e.stopPropagation();
    infoTypeWrapper?.classList.add('open');
    infoTypeDropdown?.classList.add('show');
});

infoTypeSelect?.addEventListener('input', () => {
    infoTypeWrapper?.classList.remove('open');
    infoTypeDropdown?.classList.remove('show');
});

document.querySelectorAll('.combo-option').forEach(option => {
    option.addEventListener('click', (e) => {
        e.stopPropagation();
        const value = option.dataset.value;
        if (infoTypeSelect) {
            infoTypeSelect.value = value;
        }
        infoTypeWrapper?.classList.remove('open');
        infoTypeDropdown?.classList.remove('show');
    });
});

document.addEventListener('click', (e) => {
    if (!infoTypeWrapper?.contains(e.target)) {
        infoTypeWrapper?.classList.remove('open');
        infoTypeDropdown?.classList.remove('show');
    }
});

addInfoBtn?.addEventListener('click', (e) => {
    e.stopPropagation();
    editingItem = null;
    resetEditForm();
    document.querySelector('.edit-title').textContent = '新增自动填充与密码';
    editOverlay.classList.add('visible');
});

document.addEventListener('click', (e) => {
    if (e.target.classList.contains('edit-btn') || e.target.classList.contains('edit-icon')) {
        e.stopPropagation();
        const item = e.target.closest('.password-item');
        if (item) {
            editingItem = item;
            const id = parseInt(item.dataset.id);
            const record = records.find(r => r.id === id);
            if (record) {
                if (record.type === 'account') {
                    currentEditTab = 'account';
                    platformNameInput.value = record.platform;
                    loginAccountInput.value = record.username;
                    loginPasswordInput.value = ''; // Don't show password
                } else {
                    currentEditTab = 'single';
                    if (infoTypeSelect) infoTypeSelect.value = record.infoType;
                    labelNameInput.value = record.label;
                    infoContentInput.value = record.content;
                }
                updateEditTabs(true);
                document.querySelector('.edit-title').textContent = '编辑自动填充与密码';
                editOverlay.classList.add('visible');
            }
        }
    }
});

function resetEditForm() {
    if (platformNameInput) platformNameInput.value = '';
    if (loginAccountInput) loginAccountInput.value = '';
    if (loginPasswordInput) loginPasswordInput.value = '';
    if (infoTypeSelect) infoTypeSelect.value = '';
    if (labelNameInput) labelNameInput.value = '';
    if (infoContentInput) infoContentInput.value = '';
    currentEditTab = 'account';
    updateEditTabs(false);
}

function updateEditTabs(isEditing = false) {
    const tabsContainer = document.querySelector('.edit-tabs');
    if (tabsContainer) {
        tabsContainer.style.display = isEditing ? 'none' : 'flex';
    }
    editTabs.forEach(t => {
        t.classList.toggle('active', t.dataset.tab === currentEditTab);
    });
    if (currentEditTab === 'account') {
        accountForm?.classList.remove('hidden');
        singleForm?.classList.remove('visible');
    } else {
        accountForm?.classList.add('hidden');
        singleForm?.classList.add('visible');
    }
}

function closeEditModal() {
    editOverlay.classList.remove('visible');
    editingItem = null;
}

editCloseBtn?.addEventListener('click', closeEditModal);
editCancel?.addEventListener('click', closeEditModal);

editOverlay?.addEventListener('click', (e) => {
    if (e.target === editOverlay) closeEditModal();
});

editTabs.forEach(tab => {
    tab.addEventListener('click', () => {
        currentEditTab = tab.dataset.tab;
        updateEditTabs();
    });
});

editSubmit?.addEventListener('click', () => {
    let saved = false;
    
    if (currentEditTab === 'account') {
        const name = platformNameInput?.value.trim();
        const value = loginAccountInput?.value.trim();
        if (name && value) {
            let maskedAccount = value;
            if (/^\d+$/.test(value) && value.length >= 7) {
                maskedAccount = value.replace(/(\d{3})\d{4}(\d{4})/, '$1****$2');
            }
            const recordData = {
                id: editingItem ? parseInt(editingItem.dataset.id) : Date.now(),
                type: "account",
                platform: name,
                username: maskedAccount,
                password: loginPasswordInput.value.trim(),
                tag: "账号密码"
            };
            if (editingItem) {
                const idx = records.findIndex(r => r.id === recordData.id);
                records[idx] = recordData;
            } else {
                records.unshift(recordData);
            }
            saved = true;
        }
    } else {
        const type = infoTypeSelect?.value.trim();
        const label = labelNameInput?.value.trim();
        const content = infoContentInput?.value.trim();
        if (type && label) {
            const maskedContent = maskContent(type, content) || '未填写';
            const recordData = {
                id: editingItem ? parseInt(editingItem.dataset.id) : Date.now(),
                type: "single",
                infoType: type,
                label: label,
                content: maskedContent,
                tagClass: getRandomTagColor()
            };
            if (editingItem) {
                const idx = records.findIndex(r => r.id === recordData.id);
                records[idx] = recordData;
            } else {
                records.unshift(recordData);
            }
            saved = true;
        }
    }
    
    if (saved) {
        renderPasswordList();
        showToast('保存成功');
        closeEditModal();
    } else {
        showToast('请填写必要信息', 'error');
    }
});

// Delete Confirmation
const confirmOverlay = document.getElementById('confirmOverlay');
const confirmCancel = document.getElementById('confirmCancel');
const confirmDelete = document.getElementById('confirmDelete');
const confirmCloseBtn = document.getElementById('confirmCloseBtn');
let itemToDelete = null;

document.addEventListener('click', (e) => {
    if (e.target.classList.contains('delete-btn') || e.target.classList.contains('delete-icon')) {
        e.stopPropagation();
        itemToDelete = e.target.closest('.password-item');
        confirmOverlay.classList.add('visible');
    }
});

function closeConfirmDialog() {
    confirmOverlay.classList.remove('visible');
    itemToDelete = null;
}

confirmCancel?.addEventListener('click', closeConfirmDialog);
confirmCloseBtn?.addEventListener('click', closeConfirmDialog);

confirmDelete?.addEventListener('click', () => {
    if (itemToDelete) {
        const id = parseInt(itemToDelete.dataset.id);
        itemToDelete.style.transition = 'all 0.4s cubic-bezier(0.4, 0, 0.2, 1)';
        itemToDelete.style.opacity = '0';
        itemToDelete.style.transform = 'translateX(20px)';
        
        setTimeout(() => {
            records = records.filter(r => r.id !== id);
            renderPasswordList();
            showToast('已成功删除该条信息', 'info');
        }, 400);
    }
    closeConfirmDialog();
});

confirmOverlay?.addEventListener('click', (e) => {
    if (e.target === confirmOverlay) {
        closeConfirmDialog();
    }
});

// Platform Icons Config
const platformLogos = {
    '微信': { icon: 'assets/logos/weixin.svg', bg: 'transparent', hasLogo: true },
    '微博': { icon: 'assets/logos/weibo.svg', bg: 'transparent', hasLogo: true },
    '飞书': { icon: 'assets/logos/feishu.svg', bg: 'transparent', hasLogo: true },
    '淘宝': { icon: 'assets/logos/taobao.png', bg: 'transparent', hasLogo: true },
    'QQ': { icon: 'assets/logos/qq.png', bg: 'transparent', hasLogo: true },
    '钉钉': { icon: 'assets/logos/dingtalk.png', bg: 'transparent', hasLogo: true },
    '抖音': { icon: 'assets/logos/douyin.png', bg: 'transparent', hasLogo: true },
    '百度': { icon: 'assets/logos/baidu.png', bg: 'transparent', hasLogo: true },
    '哔哩哔哩': { icon: 'assets/logos/bilibili.png', bg: 'transparent', hasLogo: true },
    'B站': { icon: 'assets/logos/bilibili.png', bg: 'transparent', hasLogo: true },
    'Discord': { icon: 'assets/CodeBubbyAssets/252_222/1.svg', bg: 'transparent', hasLogo: true },
    'Discard': { icon: 'assets/CodeBubbyAssets/252_222/1.svg', bg: 'transparent', hasLogo: true },
    'GitHub': { icon: 'assets/logos/github.png', bg: 'transparent', hasLogo: true },
    'Google': { icon: 'assets/logos/google.png', bg: 'transparent', hasLogo: true },
    'Facebook': { icon: 'assets/logos/facebook.png', bg: 'transparent', hasLogo: true },
    'Instagram': { icon: 'assets/logos/instagram.png', bg: 'transparent', hasLogo: true },
    'Twitter': { icon: 'assets/logos/twitter.png', bg: 'transparent', hasLogo: true },
    'LinkedIn': { icon: 'assets/logos/linkedin.png', bg: 'transparent', hasLogo: true },
    'Slack': { icon: 'assets/logos/slack.png', bg: 'transparent', hasLogo: true },
    'Notion': { icon: 'assets/logos/notion.png', bg: 'transparent', hasLogo: true },
    'Telegram': { icon: 'assets/logos/telegram.png', bg: 'transparent', hasLogo: true },
    'WhatsApp': { icon: 'assets/logos/whatsapp.png', bg: 'transparent', hasLogo: true },
    'Zoom': { icon: 'assets/logos/zoom.png', bg: 'transparent', hasLogo: true },
    'Steam': { icon: 'assets/logos/steam.png', bg: 'transparent', hasLogo: true },
    'Spotify': { icon: 'assets/logos/spotify.png', bg: 'transparent', hasLogo: true },
    'Netflix': { icon: 'assets/logos/netflix.png', bg: 'transparent', hasLogo: true },
    'YouTube': { icon: 'assets/logos/youtube.png', bg: 'transparent', hasLogo: true },
    '京东': { icon: 'assets/logos/jd.png', bg: 'transparent', hasLogo: true },
    '拼多多': { icon: 'assets/logos/pinduoduo.png', bg: 'transparent', hasLogo: true },
    '美团': { icon: 'assets/logos/meituan.png', bg: 'transparent', hasLogo: true },
    '饿了么': { icon: 'assets/logos/eleme.png', bg: 'transparent', hasLogo: true },
    '支付宝': { icon: 'assets/logos/alipay.png', bg: 'transparent', hasLogo: true },
    '天猫': { icon: 'assets/logos/tmall.png', bg: 'transparent', hasLogo: true },
    '闲鱼': { icon: 'assets/logos/xianyu.png', bg: 'transparent', hasLogo: true },
    '知乎': { icon: 'assets/logos/zhihu.png', bg: 'transparent', hasLogo: true },
    '快手': { icon: 'assets/logos/kuaishou.png', bg: 'transparent', hasLogo: true },
    '小米': { icon: 'assets/logos/xiaomi.png', bg: 'transparent', hasLogo: true },
    '华为': { icon: 'assets/logos/huawei.png', bg: 'transparent', hasLogo: true },
    'Apple': { icon: 'assets/logos/apple.png', bg: 'transparent', hasLogo: true },
    'Microsoft': { icon: 'assets/logos/microsoft.png', bg: 'transparent', hasLogo: true },
    'GitLab': { icon: 'assets/logos/gitlab.png', bg: 'transparent', hasLogo: true },
};

const defaultBgColors = ['#F2F9FF', '#EAFAEE', '#FFFDF5', '#FFFBF5', '#FFF7F7', '#E7DEFA', '#E5FBFC', '#FFF1FF', '#FFF5F9', '#FFF6E6'];

function getStableBgColor(str) {
    let hash = 0;
    for (let i = 0; i < str.length; i++) hash = str.charCodeAt(i) + ((hash << 5) - hash);
    return defaultBgColors[Math.abs(hash) % defaultBgColors.length];
}

function getPlatformIcon(platformName) {
    if (!platformName) return { bg: '#EAFAEE', initial: '?', isDefault: true };
    const name = platformName.trim();
    if (platformLogos[name]) return { ...platformLogos[name], isDefault: false };
    return { bg: getStableBgColor(name), initial: name.charAt(0).toUpperCase(), isDefault: true };
}

function getInfoTypeIcon(type) {
    const typeLower = type.toLowerCase();
    if (typeLower.includes('手机')) return { icon: 'assets/CodeBubbyAssets/65_5776/4.svg', bg: '#F2F9FF' };
    if (typeLower.includes('邮箱')) return { icon: 'assets/CodeBubbyAssets/65_5776/2.svg', bg: '#FFFDF5' };
    if (typeLower.includes('身份证')) return { icon: 'assets/CodeBubbyAssets/65_5776/3.svg', bg: '#FFFBF5' };
    return { icon: 'assets/CodeBubbyAssets/65_5776/1.svg', bg: '#EAFAEE', isDefault: true };
}

const tagColors = ['tag-blue', 'tag-green', 'tag-yellow', 'tag-orange', 'tag-red', 'tag-purple', 'tag-cyan', 'tag-magenta', 'tag-pink', 'tag-deep-orange'];
function getRandomTagColor() { return tagColors[Math.floor(Math.random() * tagColors.length)]; }

function maskContent(type, content) {
    if (!content) return '';
    const typeLower = type.toLowerCase();
    if (typeLower.includes('手机')) return content.replace(/(\d{3})\d{4}(\d{4})/, '$1****$2');
    if (typeLower.includes('身份证')) return content.replace(/(\d{4})\d{10}(\d{4})/, '$1**********$2');
    if (typeLower.includes('邮箱')) {
        const [name, domain] = content.split('@');
        return name ? `${name.substring(0, 2)}***@${domain}` : content;
    }
    return content;
}

// Auth Card Combo and Save Logic
function initAuthForm() {
    const authAccountWrapper = document.getElementById('authAccountWrapper');
    const authAccountInput = document.getElementById('authAccountInput');
    const authPasswordInput = document.getElementById('authPasswordInput');
    const authAccountDropdown = document.getElementById('authAccountDropdown');
    const authSaveLocal = document.getElementById('authSaveLocal');
    const saveLocalCheckbox = document.getElementById('saveLocalCheckbox');

    if (!authAccountWrapper || !authAccountInput) return;

    // 动态渲染下拉菜单
    const renderAuthDropdown = () => {
        if (!authAccountDropdown) return;
        const accountRecords = records.filter(r => r.type === 'account');
        
        authAccountDropdown.innerHTML = accountRecords.map(item => {
            const iconConfig = getPlatformIcon(item.platform);
            return `
                <div class="auth-combo-option" data-value="${item.username}" data-password="${item.password}">
                    <div class="option-icon-wrap">
                        <img src="${iconConfig.icon || 'assets/CodeBubbyAssets/1_6337/1.svg'}" alt="" class="option-icon">
                    </div>
                    <div class="option-content">
                        <div class="option-title">${item.platform}</div>
                        <div class="option-desc">${item.username}</div>
                    </div>
                </div>
            `;
        }).join('');

        // 重新绑定点击事件
        authAccountDropdown.querySelectorAll('.auth-combo-option').forEach(option => {
            option.addEventListener('click', (e) => {
                e.stopPropagation();
                authAccountInput.value = option.dataset.value;
                // 自动填充密码
                if (authPasswordInput && option.dataset.password) {
                    authPasswordInput.value = option.dataset.password;
                }
                authAccountWrapper.classList.remove('open');
                authAccountDropdown.classList.remove('show');
                // 选择下拉项时隐藏“加密保存”
                if (authSaveLocal) authSaveLocal.style.display = 'none';
            });
        });
    };

    renderAuthDropdown();

    // Toggle dropdown
    authAccountWrapper.addEventListener('click', (e) => {
        // 如果是点击输入框，且当前已关闭，则打开并更新菜单内容（确保数据同步）
        if (e.target === authAccountInput) {
            if (!authAccountWrapper.classList.contains('open')) {
                renderAuthDropdown();
                authAccountWrapper.classList.add('open');
                if (authAccountDropdown) authAccountDropdown.classList.add('show');
            }
            return;
        }
        const isOpen = authAccountWrapper.classList.toggle('open');
        if (isOpen) renderAuthDropdown();
        if (authAccountDropdown) authAccountDropdown.classList.toggle('show', isOpen);
    });

    // Also open on focus
    authAccountInput.addEventListener('focus', () => {
        renderAuthDropdown();
        authAccountWrapper.classList.add('open');
        if (authAccountDropdown) authAccountDropdown.classList.add('show');
    });

    // Close dropdown on click outside
    document.addEventListener('click', (e) => {
        if (!authAccountWrapper.contains(e.target)) {
            authAccountWrapper.classList.remove('open');
            if (authAccountDropdown) authAccountDropdown.classList.remove('show');
        }
    });

    // Input logic
    const handleInput = () => {
        // Close dropdown when typing
        authAccountWrapper.classList.remove('open');
        if (authAccountDropdown) authAccountDropdown.classList.remove('show');
        
        // Show "Save to local" checkbox when there's input
        const hasContent = (authAccountInput.value.length > 0) || (authPasswordInput && authPasswordInput.value.length > 0);
        if (hasContent) {
            if (authSaveLocal) authSaveLocal.style.display = 'flex';
            if (saveLocalCheckbox) saveLocalCheckbox.checked = true;
        } else {
            if (authSaveLocal) authSaveLocal.style.display = 'none';
        }
    };

    authAccountInput.addEventListener('input', handleInput);
    if (authPasswordInput) {
        authPasswordInput.addEventListener('input', handleInput);
    }

    // Auth Login Result Logic
    const authCard = document.querySelector('.auth-card');
    const authLoginBtn = document.getElementById('authLoginBtn');
    const authAlwaysBtn = document.getElementById('authAlwaysBtn');
    const authCancelBtn = document.getElementById('authCancelBtn');
    const authResult = document.getElementById('authResult');
    const resultIcon = document.getElementById('resultIcon');
    const resultLabel = document.getElementById('resultLabel');
    const resultDesc = document.getElementById('resultDesc');
    const aiStatus = document.querySelector('.ai-status');

    const showResult = (type) => {
        if (!authCard || !authResult) return;
        
        if (type === 'allow') {
            authCard.classList.add('success');
            if (resultIcon) resultIcon.src = 'assets/CodeBubbyAssets/72_11712/1.svg';
            if (resultLabel) resultLabel.textContent = '已允许：';
            if (resultDesc) resultDesc.textContent = '您已允许此授权登录。';
        } else if (type === 'deny') {
            authCard.classList.add('denied');
            if (resultIcon) resultIcon.src = 'assets/CodeBubbyAssets/72_11712/2.svg';
            if (resultLabel) resultLabel.textContent = '已拒绝：';
            if (resultDesc) resultDesc.textContent = '您已拒绝此授权登录。';
        }
        
        authResult.style.display = 'block';
        if (aiStatus) aiStatus.style.display = 'none'; // Hide "ToClaw will continue..."
    };

    authLoginBtn?.addEventListener('click', () => showResult('allow'));
    authAlwaysBtn?.addEventListener('click', () => showResult('allow'));
    authCancelBtn?.addEventListener('click', () => showResult('deny'));
}

// Initialize
document.addEventListener('DOMContentLoaded', () => {
    renderPasswordList();
    initAuthForm();
    
    // Smooth entrance animation
    const elements = document.querySelectorAll('.task-card, .nav-item, .history-item');
    elements.forEach((el, index) => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(10px)';
        setTimeout(() => {
            el.style.transition = 'opacity 0.3s ease, transform 0.3s ease';
            el.style.opacity = '1';
            el.style.transform = 'translateY(0)';
        }, index * 30);
    });
});
