// 全局数据存储
let categories = [
    { id: 1, name: '办公系统', order: 1, systemCount: 3 },
    { id: 2, name: '业务系统', order: 2, systemCount: 5 },
    { id: 3, name: '监控系统', order: 3, systemCount: 2 }
];

// 访客数据
let users = [
    { id: 1, name: '张三', department: '技术部', username: 'zhangsan', password: '123456', status: 'active' },
    { id: 2, name: '李四', department: '财务部', username: 'lisi', password: '123456', status: 'active' },
    { id: 3, name: '王五', department: '人事部', username: 'wangwu', password: '123456', status: 'active' },
    { id: 4, name: '赵六', department: '市场部', username: 'zhaoliu', password: '123456', status: 'inactive' }
];

// 访客系统绑定关系（包含账号密码信息）
let userSystemBindings = [
    { id: 1, userId: 1, systemId: 1, username: 'admin', password: '123456' },
    { id: 2, userId: 1, systemId: 2, username: 'zhangsan_mail', password: 'mail123' },
    { id: 3, userId: 1, systemId: 4, username: 'zhangsan_crm', password: 'crm123' },
    { id: 4, userId: 1, systemId: 5, username: 'zhangsan_erp', password: 'erp123' },
    { id: 5, userId: 1, systemId: 6, username: 'zhangsan_finance', password: 'fin123' },
    { id: 6, userId: 1, systemId: 8, username: 'zhangsan_sales', password: 'sales123' },
    { id: 7, userId: 1, systemId: 9, username: 'monitor_admin', password: 'mon123' },
    { id: 8, userId: 2, systemId: 4, username: 'lisi_crm', password: 'crm123' },
    { id: 9, userId: 2, systemId: 6, username: 'finance_admin', password: 'fin123' },
    { id: 10, userId: 3, systemId: 1, username: 'wangwu_oa', password: 'oa123' }
];

// 系统数据（删除账号密码字段）
let systems = [
    { id: 1, name: 'OA办公系统', ip: '192.168.1.100', visible: true, categoryId: 1 },
    { id: 2, name: '邮件系统', ip: '192.168.1.101', visible: true, categoryId: 1 },
    { id: 3, name: '文档管理', ip: '192.168.1.102', visible: false, categoryId: 1 },
    { id: 4, name: 'CRM系统', ip: '192.168.1.200', visible: true, categoryId: 2 },
    { id: 5, name: 'ERP系统', ip: '192.168.1.201', visible: true, categoryId: 2 },
    { id: 6, name: '财务系统', ip: '192.168.1.202', visible: true, categoryId: 2 },
    { id: 7, name: '库存管理', ip: '192.168.1.203', visible: false, categoryId: 2 },
    { id: 8, name: '销售系统', ip: '192.168.1.204', visible: true, categoryId: 2 },
    { id: 9, name: '服务器监控', ip: '192.168.1.300', visible: true, categoryId: 3 },
    { id: 10, name: '网络监控', ip: '192.168.1.301', visible: true, categoryId: 3 }
];

// 日志数据 - 增强版数据结构
let logs = [
    { id: 1, time: '2024-01-15 09:30:15', level: 'info', type: 'system', message: '系统启动成功', user: 'system', ip: '127.0.0.1', details: '系统管理后台启动完成' },
    { id: 2, time: '2024-01-15 10:30:25', level: 'info', type: 'portal', message: '访客admin登录系统', user: 'admin', ip: '192.168.1.10', details: '管理员成功登录系统后台' },
    { id: 3, time: '2024-01-15 10:35:12', level: 'info', type: 'system', message: '新建系统类别：测试类别', user: 'admin', ip: '192.168.1.10', details: '管理员创建了新的系统类别' },
    { id: 4, time: '2024-01-15 10:40:08', level: 'warning', type: 'system', message: '系统连接超时：192.168.1.105', user: 'system', ip: '192.168.1.10', details: '系统连接检测超时' },
    { id: 5, time: '2024-01-15 11:15:33', level: 'info', type: 'system', message: '修改系统信息：OA办公系统', user: 'admin', ip: '192.168.1.10', details: '更新了OA办公系统的配置信息' },
    { id: 6, time: '2024-01-15 11:20:45', level: 'error', type: 'system', message: '系统连接失败：192.168.1.999', user: 'system', ip: '192.168.1.10', details: '无法连接到指定的系统地址' },
    { id: 7, time: '2024-01-15 14:25:17', level: 'info', type: 'system', message: '删除系统：测试系统', user: 'admin', ip: '192.168.1.10', details: '管理员删除了测试系统' },
    { id: 8, time: '2024-01-15 15:10:22', level: 'warning', type: 'portal', message: '密码强度不足警告', user: 'zhangsan', ip: '192.168.1.101', details: '用户尝试设置弱密码' },
    { id: 9, time: '2024-01-15 16:05:38', level: 'info', type: 'system', message: '系统类别排序调整', user: 'admin', ip: '192.168.1.10', details: '管理员调整了系统类别的显示顺序' },
    { id: 10, time: '2024-01-15 16:30:12', level: 'info', type: 'portal', message: '用户登录成功：张三', user: 'zhangsan', ip: '192.168.1.101', details: '用户张三成功登录系统' },
    { id: 11, time: '2024-01-15 16:35:45', level: 'info', type: 'portal', message: '访问系统：OA办公系统', user: 'zhangsan', ip: '192.168.1.101', details: '用户张三点击进入OA办公系统' },
    { id: 12, time: '2024-01-15 17:20:30', level: 'info', type: 'portal', message: '用户登录成功：李四', user: 'lisi', ip: '192.168.1.102', details: '用户李四成功登录系统' },
    { id: 13, time: '2024-01-15 17:25:15', level: 'info', type: 'portal', message: '访问系统：CRM系统', user: 'lisi', ip: '192.168.1.102', details: '用户李四点击进入CRM系统' }
];

// 日志分页配置
let logPagination = {
    currentPage: 1,
    pageSize: 10,
    totalPages: 1,
    totalLogs: 0
};

// DOM元素
const navItems = document.querySelectorAll('.nav-item');
const pages = document.querySelectorAll('.page');
const pageTitle = document.getElementById('page-title');
const modal = document.getElementById('modal');
const modalTitle = document.getElementById('modal-title');
const modalBody = document.getElementById('modal-body');
const modalClose = document.getElementById('modal-close');

// 页面标题映射
const pageTitles = {
    'category': '系统类别管理',
    'system': '系统管理',
    'user-management': '访客管理',
    'user': '用户设置',
    'log': '系统日志'
};

// 登录状态管理
let isLoggedIn = false;
const ADMIN_USERNAME = 'admin';
const ADMIN_PASSWORD = 'admin123';

// 登录验证函数
function validateLogin(username, password) {
    return username === ADMIN_USERNAME && password === ADMIN_PASSWORD;
}

// 显示登录错误
function showLoginError(message) {
    const errorDiv = document.getElementById('login-error');
    const errorText = document.getElementById('error-message');
    errorText.textContent = message;
    errorDiv.style.display = 'flex';
    
    // 3秒后自动隐藏错误信息
    setTimeout(() => {
        errorDiv.style.display = 'none';
    }, 3000);
}

// 隐藏登录错误
function hideLoginError() {
    const errorDiv = document.getElementById('login-error');
    errorDiv.style.display = 'none';
}

// 登录处理函数
function handleLogin(event) {
    event.preventDefault();
    
    const username = document.getElementById('login-username').value.trim();
    const password = document.getElementById('login-password').value.trim();
    const rememberMe = document.getElementById('remember-me').checked;
    
    // 表单验证
    if (!username) {
        showLoginError('请输入用户名');
        return;
    }
    
    if (!password) {
        showLoginError('请输入密码');
        return;
    }
    
    // 验证登录信息
    if (validateLogin(username, password)) {
        isLoggedIn = true;
        
        // 如果选择记住密码，保存到localStorage
        if (rememberMe) {
            localStorage.setItem('rememberedUsername', username);
            localStorage.setItem('isLoggedIn', 'true');
        } else {
            localStorage.removeItem('rememberedUsername');
            localStorage.removeItem('isLoggedIn');
        }
        
        // 隐藏登录页面，显示主应用
        document.getElementById('login-page').style.display = 'none';
        document.getElementById('main-app').style.display = 'block';
        
        // 记录门户日志 - 用户登录成功
        addPortalLog('info', `用户 ${username} 成功登录系统`, `用户通过登录页面成功进入系统`);
        
        // 初始化主应用
        initializeApp();
    } else {
        showLoginError('用户名或密码错误，请重试');
        // 记录门户日志 - 登录失败
        addPortalLog('warning', `用户 ${username} 登录失败`, `用户尝试登录但密码错误`);
    }
}

// 检查登录状态
function checkLoginStatus() {
    const savedLoginStatus = localStorage.getItem('isLoggedIn');
    const rememberedUsername = localStorage.getItem('rememberedUsername');
    
    if (savedLoginStatus === 'true' && rememberedUsername) {
        isLoggedIn = true;
        document.getElementById('login-page').style.display = 'none';
        document.getElementById('main-app').style.display = 'block';
        initializeApp();
    } else {
        document.getElementById('login-page').style.display = 'block';
        document.getElementById('main-app').style.display = 'none';
        
        // 如果有记住的用户名，自动填充
        if (rememberedUsername) {
            document.getElementById('login-username').value = rememberedUsername;
            document.getElementById('remember-me').checked = true;
        }
    }
}

// 退出登录
function logout() {
    const currentUser = localStorage.getItem('rememberedUsername') || '未知用户';
    
    isLoggedIn = false;
    localStorage.removeItem('isLoggedIn');
    localStorage.removeItem('rememberedUsername');
    
    // 清空表单
    document.getElementById('login-username').value = '';
    document.getElementById('login-password').value = '';
    document.getElementById('remember-me').checked = false;
    
    // 显示登录页面
    document.getElementById('login-page').style.display = 'block';
    document.getElementById('main-app').style.display = 'none';
    
    // 记录门户日志 - 用户退出
    addPortalLog('info', `用户 ${currentUser} 退出系统`, `用户主动退出登录`);
}

// 初始化主应用
function initializeApp() {
    initNavigation();
    renderCategories();
    renderSystems();
    renderUsers();
    renderLogs();
    initEventListeners();
}

// 初始化
document.addEventListener('DOMContentLoaded', function() {
    // 检查登录状态
    checkLoginStatus();
    
    // 绑定登录表单事件
    const loginForm = document.getElementById('login-form');
    if (loginForm) {
        loginForm.addEventListener('submit', handleLogin);
    }
    
    // 绑定输入框事件，隐藏错误信息
    const usernameInput = document.getElementById('login-username');
    const passwordInput = document.getElementById('login-password');
    
    if (usernameInput) {
        usernameInput.addEventListener('input', hideLoginError);
    }
    
    if (passwordInput) {
        passwordInput.addEventListener('input', hideLoginError);
    }
    
    // 初始化事件监听器
    initEventListeners();
});

// 导航功能
function initNavigation() {
    navItems.forEach(item => {
        item.addEventListener('click', function() {
            const targetPage = this.dataset.page;
            switchPage(targetPage);
        });
    });
}

function switchPage(pageId) {
    // 更新导航状态
    navItems.forEach(item => {
        item.classList.remove('active');
        if (item.dataset.page === pageId) {
            item.classList.add('active');
        }
    });

    // 更新页面显示
    pages.forEach(page => {
        page.classList.remove('active');
        if (page.id === pageId + '-page') {
            page.classList.add('active');
        }
    });

    // 更新页面标题
    pageTitle.textContent = pageTitles[pageId] || '系统管理';
    
    // 记录门户日志 - 页面访问
    const currentUser = localStorage.getItem('rememberedUsername') || '未知用户';
    const pageTitle = pageTitles[pageId] || '系统管理';
    addPortalLog('info', `用户 ${currentUser} 访问了${pageTitle}页面`, `用户通过导航菜单进入${pageTitle}页面`);
}

// 渲染系统类别
function renderCategories() {
    const categoryList = document.getElementById('category-list');
    categoryList.innerHTML = '';

    categories.sort((a, b) => a.order - b.order).forEach(category => {
        const categoryItem = document.createElement('div');
        categoryItem.className = 'category-item';
        categoryItem.draggable = true;
        categoryItem.dataset.categoryId = category.id;
        
        categoryItem.innerHTML = `
            <div class="category-info">
                <i class="fas fa-grip-vertical"></i>
                <span class="category-name">${category.name}</span>
                <span class="category-count">${category.systemCount}</span>
            </div>
            <div class="category-actions">
                <button class="btn btn-sm btn-secondary" onclick="editCategory(${category.id})">
                    <i class="fas fa-edit"></i> 编辑
                </button>
                <button class="btn btn-sm btn-danger" onclick="deleteCategory(${category.id})">
                    <i class="fas fa-trash"></i> 删除
                </button>
            </div>
        `;
        
        categoryList.appendChild(categoryItem);
    });

    initDragAndDrop();
}

// 拖拽排序功能
function initDragAndDrop() {
    const categoryItems = document.querySelectorAll('.category-item');
    
    categoryItems.forEach(item => {
        item.addEventListener('dragstart', handleDragStart);
        item.addEventListener('dragover', handleDragOver);
        item.addEventListener('dragleave', handleDragLeave);
        item.addEventListener('drop', handleDrop);
        item.addEventListener('dragend', handleDragEnd);
    });
}

let draggedElement = null;

function handleDragStart(e) {
    draggedElement = this;
    this.classList.add('dragging');
    e.dataTransfer.effectAllowed = 'move';
    e.dataTransfer.setData('text/html', this.outerHTML);
}

function handleDragOver(e) {
    e.preventDefault();
    e.dataTransfer.dropEffect = 'move';
    
    // 添加拖拽悬停效果
    if (this !== draggedElement) {
        this.classList.add('drag-over');
    }
}

function handleDragLeave(e) {
    this.classList.remove('drag-over');
}

function handleDrop(e) {
    e.preventDefault();
    this.classList.remove('drag-over');
    
    if (this !== draggedElement) {
        const draggedId = parseInt(draggedElement.dataset.categoryId);
        const targetId = parseInt(this.dataset.categoryId);
        
        // 重新排序
        reorderCategories(draggedId, targetId);
        renderCategories();
        addLog('info', '系统类别排序调整');
    }
}

function handleDragEnd(e) {
    // 清除所有拖拽相关的样式
    document.querySelectorAll('.category-item').forEach(item => {
        item.classList.remove('dragging', 'drag-over');
    });
    draggedElement = null;
}

function reorderCategories(draggedId, targetId) {
    const draggedIndex = categories.findIndex(c => c.id === draggedId);
    const targetIndex = categories.findIndex(c => c.id === targetId);
    
    const draggedCategory = categories[draggedIndex];
    categories.splice(draggedIndex, 1);
    categories.splice(targetIndex, 0, draggedCategory);
    
    // 重新分配order值
    categories.forEach((category, index) => {
        category.order = index + 1;
    });
}

// 渲染系统列表
function renderSystems(filteredSystems = null) {
    const tableBody = document.getElementById('system-table-body');
    tableBody.innerHTML = '';
    
    const systemsToRender = filteredSystems || systems;

    systemsToRender.forEach(system => {
        const category = categories.find(c => c.id === system.categoryId);
        // 获取绑定到该系统的访客
        const boundUsers = getBoundUsers(system.id);
        const userNames = boundUsers.map(user => user.name).join(', ') || '无';
        
        const row = document.createElement('tr');
        
        row.innerHTML = `
            <td>${system.name}</td>
            <td>${system.ip}</td>
            <td>
                <span class="bound-users">${userNames}</span>
            </td>
            <td>
                <span class="status-badge ${system.visible ? 'status-active' : 'status-inactive'}">
                    ${system.visible ? '显示' : '隐藏'}
                </span>
            </td>
            <td>${category ? category.name : '未分类'}</td>
            <td>
                <div class="action-buttons">
                    <button class="btn btn-sm btn-secondary" onclick="manageSystemUsers(${system.id})">
                        <i class="fas fa-users"></i> 管理
                    </button>
                    <button class="btn btn-sm btn-secondary" onclick="editSystem(${system.id})">
                        <i class="fas fa-edit"></i> 编辑
                    </button>
                    <button class="btn btn-sm btn-danger" onclick="deleteSystem(${system.id})">
                        <i class="fas fa-trash"></i> 删除
                    </button>
                </div>
            </td>
        `;
        
        tableBody.appendChild(row);
    });
    
    // 更新类别筛选选项
    updateCategoryFilterOptions();
}

// 获取绑定到指定系统的访客
function getBoundUsers(systemId) {
    const bindings = userSystemBindings.filter(binding => binding.systemId === systemId);
    return bindings.map(binding => {
        const user = users.find(u => u.id === binding.userId);
        return user;
    }).filter(user => user); // 过滤掉undefined
}

// 渲染访客列表
function renderUsers() {
    const tableBody = document.getElementById('user-table-body');
    if (!tableBody) return;
    
    tableBody.innerHTML = '';

    users.forEach(user => {
        // 获取访客绑定的系统
        const boundSystems = getBoundSystems(user.id);
        let systemDisplay, tooltipText;
        
        if (boundSystems.length === 0) {
            systemDisplay = '无';
            tooltipText = '';
        } else if (boundSystems.length <= 4) {
            systemDisplay = boundSystems.map(system => system.name).join(', ');
            tooltipText = '';
        } else {
            // 超过4个系统时，显示前4个加省略号
            const firstFour = boundSystems.slice(0, 4).map(system => system.name).join(', ');
            systemDisplay = firstFour + '...';
            tooltipText = boundSystems.map(system => system.name).join(', ');
        }
        
        const row = document.createElement('tr');
        
        row.innerHTML = `
            <td>${user.name}</td>
            <td>${user.department}</td>
            <td>
                <span class="status-badge ${user.status === 'active' ? 'status-active' : 'status-inactive'}">
                    ${user.status === 'active' ? '启用' : '禁用'}
                </span>
            </td>
            <td>
                <span class="bound-systems" ${tooltipText ? `title="${tooltipText}"` : ''}>${systemDisplay}</span>
            </td>
            <td>
                <div class="action-buttons">
                    <button class="btn btn-sm btn-secondary" onclick="manageUserSystems(${user.id})">
                        <i class="fas fa-cog"></i> 管理
                    </button>
                    <button class="btn btn-sm btn-secondary" onclick="editUser(${user.id})">
                        <i class="fas fa-edit"></i> 编辑
                    </button>
                    <button class="btn btn-sm btn-danger" onclick="deleteUser(${user.id})">
                        <i class="fas fa-trash"></i> 删除
                    </button>
                </div>
            </td>
        `;
        
        tableBody.appendChild(row);
    });
}

// 获取访客绑定的系统
function getBoundSystems(userId) {
    const bindings = userSystemBindings.filter(binding => binding.userId === userId);
    return bindings.map(binding => {
        const system = systems.find(s => s.id === binding.systemId);
        return system;
    }).filter(system => system); // 过滤掉undefined
}

// 增强版渲染日志函数，支持分页和新数据结构
function renderLogs(filteredLogs = null) {
    const logContainer = document.getElementById('log-container');
    const logsToRender = filteredLogs || logs;
    
    // 更新分页信息
    logPagination.totalLogs = logsToRender.length;
    logPagination.totalPages = Math.ceil(logPagination.totalLogs / logPagination.pageSize);
    
    // 确保当前页不超出范围
    if (logPagination.currentPage > logPagination.totalPages) {
        logPagination.currentPage = Math.max(1, logPagination.totalPages);
    }
    
    // 计算分页数据
    const startIndex = (logPagination.currentPage - 1) * logPagination.pageSize;
    const endIndex = startIndex + logPagination.pageSize;
    const paginatedLogs = logsToRender.slice().reverse().slice(startIndex, endIndex);
    
    // 清空容器
    logContainer.innerHTML = '';
    
    if (paginatedLogs.length === 0) {
        logContainer.innerHTML = `
            <div class="empty-logs">
                <i class="fas fa-file-alt"></i>
                <h4>暂无日志数据</h4>
                <p>当前筛选条件下没有找到相关日志</p>
            </div>
        `;
    } else {
        paginatedLogs.forEach(log => {
            const logEntry = document.createElement('div');
            logEntry.className = `log-entry ${log.level} ${log.type}`;
            logEntry.onclick = () => showLogDetail(log);
            
            logEntry.innerHTML = `
                <div class="log-time">${log.time}</div>
                <div class="log-content">
                    <div class="log-header">
                        <span class="log-type ${log.type}">${log.type === 'system' ? '系统' : '门户'}</span>
                        <span class="log-user">用户: ${log.user}</span>
                        <span class="log-ip">IP: ${log.ip}</span>
                    </div>
                    <div class="log-message">${log.message}</div>
                </div>
            `;
            
            logContainer.appendChild(logEntry);
        });
    }
    
    // 更新统计信息
    updateLogStats(logsToRender);
    
    // 渲染分页控件
    renderLogPagination();
}

// 事件监听器
function initEventListeners() {
    // 新建类别按钮
    document.getElementById('add-category-btn').addEventListener('click', showAddCategoryModal);
    
    // 新建系统按钮
    document.getElementById('add-system-btn').addEventListener('click', showAddSystemModal);
    
    // 新建访客按钮
    const addUserBtn = document.getElementById('add-user-btn');
    if (addUserBtn) {
        addUserBtn.addEventListener('click', showAddUserModal);
    }
    
    // 模态框关闭
    modalClose.addEventListener('click', closeModal);
    modal.addEventListener('click', function(e) {
        if (e.target === modal) {
            closeModal();
        }
    });
    
    // 访客设置表单
    const userSettingsForm = document.getElementById('user-settings-form');
    if (userSettingsForm) {
        userSettingsForm.addEventListener('submit', function(e) {
            e.preventDefault();
            alert('设置已保存！');
            addLog('info', '访客设置已更新');
        });
    }
    
    // 退出登录按钮
    const logoutBtn = document.getElementById('logout-btn');
    if (logoutBtn) {
        logoutBtn.addEventListener('click', logout);
    }
    
    // 日志功能事件监听
    document.getElementById('log-level-filter').addEventListener('change', filterLogs);
    document.getElementById('log-type-filter').addEventListener('change', filterLogs);
    document.getElementById('log-date-start').addEventListener('change', filterLogs);
    document.getElementById('log-date-end').addEventListener('change', filterLogs);
    document.getElementById('log-search').addEventListener('input', handleLogSearchInput);
    document.getElementById('log-search-trigger-btn').addEventListener('click', triggerLogSearch);
    document.getElementById('log-reset-filters-btn').addEventListener('click', resetLogFilters);
    document.getElementById('log-search-clear-btn').addEventListener('click', clearLogSearch);
    document.getElementById('export-logs-btn').addEventListener('click', exportLogs);
    document.getElementById('clear-logs-btn').addEventListener('click', clearAllLogs);
    document.getElementById('toggle-charts-btn').addEventListener('click', toggleLogCharts);
    
    // 支持回车键触发日志搜索
    document.getElementById('log-search').addEventListener('keypress', function(e) {
        if (e.key === 'Enter') {
            triggerLogSearch();
        }
    });
    
    // 系统筛选和搜索
    document.getElementById('system-search').addEventListener('input', handleSearchInput);
    document.getElementById('search-trigger-btn').addEventListener('click', triggerSearch);
    document.getElementById('reset-filters-btn').addEventListener('click', resetAllFilters);
    document.getElementById('search-clear-btn').addEventListener('click', clearSearchInput);
    
    // 支持回车键触发搜索
    document.getElementById('system-search').addEventListener('keypress', function(e) {
        if (e.key === 'Enter') {
            triggerSearch();
        }
    });
}

// 模态框功能
function showModal(title, content) {
    modalTitle.textContent = title;
    modalBody.innerHTML = content;
    modal.classList.add('show');
}

function closeModal() {
    console.log('closeModal函数被调用');
    if (modal) {
        modal.classList.remove('show');
        console.log('弹窗已关闭');
    } else {
        console.error('modal元素未找到');
    }
}

// 新建类别模态框
function showAddCategoryModal() {
    const content = `
        <form id="category-form">
            <div class="form-group">
                <label>类别名称</label>
                <input type="text" id="category-name" required>
            </div>
            <div class="form-actions">
                <button type="submit" class="btn btn-primary">保存</button>
                <button type="button" class="btn btn-secondary" onclick="closeModal()">取消</button>
            </div>
        </form>
    `;
    
    showModal('新建系统类别', content);
    
    document.getElementById('category-form').addEventListener('submit', function(e) {
        e.preventDefault();
        const name = document.getElementById('category-name').value;
        addCategory(name);
        closeModal();
    });
}

// 编辑类别
function editCategory(id) {
    const category = categories.find(c => c.id === id);
    if (!category) return;
    
    const content = `
        <form id="edit-category-form">
            <div class="form-group">
                <label>类别名称</label>
                <input type="text" id="edit-category-name" value="${category.name}" required>
            </div>
            <div class="form-actions">
                <button type="submit" class="btn btn-primary">保存</button>
                <button type="button" class="btn btn-secondary" onclick="closeModal()">取消</button>
            </div>
        </form>
    `;
    
    showModal('编辑系统类别', content);
    
    document.getElementById('edit-category-form').addEventListener('submit', function(e) {
        e.preventDefault();
        const name = document.getElementById('edit-category-name').value;
        updateCategory(id, name);
        closeModal();
    });
}

// 新建系统模态框
function showAddSystemModal() {
    const categoryOptions = categories.map(c => 
        `<option value="${c.id}">${c.name}</option>`
    ).join('');
    
    const content = `
        <form id="system-form">
            <div class="form-group">
                <label>系统名称</label>
                <input type="text" id="system-name" required>
            </div>
            <div class="form-group">
                <label>地址</label>
                <input type="text" id="system-ip" required>
            </div>
            <div class="form-group">
                <label>是否显示</label>
                <select id="system-visible">
                    <option value="true">显示</option>
                    <option value="false">隐藏</option>
                </select>
            </div>
            <div class="form-group">
                <label>所属类别</label>
                <select id="system-category" required>
                    <option value="">请选择类别</option>
                    ${categoryOptions}
                </select>
            </div>
            <div class="form-actions">
                <button type="submit" class="btn btn-primary">保存</button>
                <button type="button" class="btn btn-secondary" onclick="closeModal()">取消</button>
            </div>
        </form>
    `;
    
    showModal('新建系统', content);
    
    document.getElementById('system-form').addEventListener('submit', function(e) {
        e.preventDefault();
        const systemData = {
            name: document.getElementById('system-name').value,
            ip: document.getElementById('system-ip').value,
            visible: document.getElementById('system-visible').value === 'true',
            categoryId: parseInt(document.getElementById('system-category').value)
        };
        addSystem(systemData);
        closeModal();
    });
}

// 编辑系统
function editSystem(id) {
    const system = systems.find(s => s.id === id);
    if (!system) return;
    
    const categoryOptions = categories.map(c => 
        `<option value="${c.id}" ${c.id === system.categoryId ? 'selected' : ''}>${c.name}</option>`
    ).join('');
    
    const content = `
        <form id="edit-system-form">
            <div class="form-group">
                <label>系统名称</label>
                <input type="text" id="edit-system-name" value="${system.name}" required>
            </div>
            <div class="form-group">
                <label>地址</label>
                <input type="text" id="edit-system-ip" value="${system.ip}" required>
            </div>
            <div class="form-group">
                <label>是否显示</label>
                <select id="edit-system-visible">
                    <option value="true" ${system.visible ? 'selected' : ''}>显示</option>
                    <option value="false" ${!system.visible ? 'selected' : ''}>隐藏</option>
                </select>
            </div>
            <div class="form-group">
                <label>所属类别</label>
                <select id="edit-system-category" required>
                    ${categoryOptions}
                </select>
            </div>
            <div class="form-actions">
                <button type="submit" class="btn btn-primary">保存</button>
                <button type="button" class="btn btn-secondary" onclick="closeModal()">取消</button>
            </div>
        </form>
    `;
    
    showModal('编辑系统', content);
    
    document.getElementById('edit-system-form').addEventListener('submit', function(e) {
        e.preventDefault();
        const systemData = {
            name: document.getElementById('edit-system-name').value,
            ip: document.getElementById('edit-system-ip').value,
            visible: document.getElementById('edit-system-visible').value === 'true',
            categoryId: parseInt(document.getElementById('edit-system-category').value)
        };
        updateSystem(id, systemData);
        closeModal();
    });
}

// 数据操作函数
function addCategory(name) {
    const newId = Math.max(...categories.map(c => c.id)) + 1;
    const newOrder = Math.max(...categories.map(c => c.order)) + 1;
    
    categories.push({
        id: newId,
        name: name,
        order: newOrder,
        systemCount: 0
    });
    
    renderCategories();
    addLog('info', `新建系统类别：${name}`);
}

function updateCategory(id, name) {
    const category = categories.find(c => c.id === id);
    if (category) {
        category.name = name;
        renderCategories();
        renderSystems();
        addLog('info', `修改系统类别：${name}`);
    }
}

function deleteCategory(id) {
    if (confirm('确定要删除这个类别吗？删除后该类别下的系统将变为未分类。')) {
        const category = categories.find(c => c.id === id);
        categories = categories.filter(c => c.id !== id);
        
        // 更新该类别下的系统
        systems.forEach(system => {
            if (system.categoryId === id) {
                system.categoryId = null;
            }
        });
        
        renderCategories();
        renderSystems();
        addLog('info', `删除系统类别：${category.name}`);
    }
}

function addSystem(systemData) {
    const newId = Math.max(...systems.map(s => s.id)) + 1;
    
    systems.push({
        id: newId,
        ...systemData
    });
    
    updateCategoryCount();
    renderSystems();
    renderCategories();
    addLog('info', `新建系统：${systemData.name}`);
}

function updateSystem(id, systemData) {
    const systemIndex = systems.findIndex(s => s.id === id);
    if (systemIndex !== -1) {
        systems[systemIndex] = { id, ...systemData };
        updateCategoryCount();
        renderSystems();
        renderCategories();
        addLog('info', `修改系统信息：${systemData.name}`);
    }
}

function deleteSystem(id) {
    if (confirm('确定要删除这个系统吗？')) {
        const system = systems.find(s => s.id === id);
        systems = systems.filter(s => s.id !== id);
        updateCategoryCount();
        renderSystems();
        renderCategories();
        addLog('info', `删除系统：${system.name}`);
    }
}

function updateCategoryCount() {
    categories.forEach(category => {
        category.systemCount = systems.filter(s => s.categoryId === category.id).length;
    });
}

// 增强版addLog函数，支持系统日志和门户日志
function addLog(level, message, type = 'system', user = 'admin', details = '') {
    const newId = Math.max(...logs.map(l => l.id)) + 1;
    const now = new Date();
    const timeString = now.getFullYear() + '-' + 
        String(now.getMonth() + 1).padStart(2, '0') + '-' + 
        String(now.getDate()).padStart(2, '0') + ' ' + 
        String(now.getHours()).padStart(2, '0') + ':' + 
        String(now.getMinutes()).padStart(2, '0') + ':' + 
        String(now.getSeconds()).padStart(2, '0');
    
    // 获取用户IP（模拟）
    const ip = user === 'system' ? '127.0.0.1' : '192.168.1.' + (Math.floor(Math.random() * 200) + 10);
    
    logs.push({
        id: newId,
        time: timeString,
        level: level,
        type: type,
        message: message,
        user: user,
        ip: ip,
        details: details || message
    });
    
    renderLogs();
}

// 门户日志记录函数
function addPortalLog(level, message, user, details = '') {
    addLog(level, message, 'portal', user, details);
}

// 系统日志记录函数
function addSystemLog(level, message, details = '') {
    addLog(level, message, 'system', 'admin', details);
}

// 更新日志统计信息
function updateLogStats(logsToShow = logs) {
    const totalCount = logsToShow.length;
    const infoCount = logsToShow.filter(log => log.level === 'info').length;
    const warningCount = logsToShow.filter(log => log.level === 'warning').length;
    const errorCount = logsToShow.filter(log => log.level === 'error').length;
    
    const totalElement = document.getElementById('log-total-count');
    const infoElement = document.getElementById('log-info-count');
    const warningElement = document.getElementById('log-warning-count');
    const errorElement = document.getElementById('log-error-count');
    
    if (totalElement) totalElement.textContent = totalCount;
    if (infoElement) infoElement.textContent = infoCount;
    if (warningElement) warningElement.textContent = warningCount;
    if (errorElement) errorElement.textContent = errorCount;
}

// 渲染分页控件
function renderLogPagination() {
    const paginationContainer = document.getElementById('log-pagination');
    
    if (logPagination.totalPages <= 1) {
        paginationContainer.innerHTML = '';
        return;
    }
    
    let paginationHTML = `
        <div class="pagination-info">
            第 ${logPagination.currentPage} 页，共 ${logPagination.totalPages} 页，总计 ${logPagination.totalLogs} 条记录
        </div>
        <div class="pagination-controls">
            <button class="pagination-btn" ${logPagination.currentPage === 1 ? 'disabled' : ''} onclick="goToLogPage(1)">
                首页
            </button>
            <button class="pagination-btn" ${logPagination.currentPage === 1 ? 'disabled' : ''} onclick="goToLogPage(${logPagination.currentPage - 1})">
                上一页
            </button>
    `;
    
    // 生成页码按钮
    const startPage = Math.max(1, logPagination.currentPage - 2);
    const endPage = Math.min(logPagination.totalPages, logPagination.currentPage + 2);
    
    for (let i = startPage; i <= endPage; i++) {
        paginationHTML += `
            <button class="pagination-btn ${i === logPagination.currentPage ? 'active' : ''}" onclick="goToLogPage(${i})">
                ${i}
            </button>
        `;
    }
    
    paginationHTML += `
            <button class="pagination-btn" ${logPagination.currentPage === logPagination.totalPages ? 'disabled' : ''} onclick="goToLogPage(${logPagination.currentPage + 1})">
                下一页
            </button>
            <button class="pagination-btn" ${logPagination.currentPage === logPagination.totalPages ? 'disabled' : ''} onclick="goToLogPage(${logPagination.totalPages})">
                末页
            </button>
        </div>
        <div class="page-size-selector">
            <label>每页显示:</label>
            <select onchange="changeLogPageSize(this.value)">
                <option value="10" ${logPagination.pageSize === 10 ? 'selected' : ''}>10条</option>
                <option value="20" ${logPagination.pageSize === 20 ? 'selected' : ''}>20条</option>
                <option value="50" ${logPagination.pageSize === 50 ? 'selected' : ''}>50条</option>
                <option value="100" ${logPagination.pageSize === 100 ? 'selected' : ''}>100条</option>
            </select>
        </div>
    `;
    
    paginationContainer.innerHTML = paginationHTML;
}

// 跳转到指定页面
function goToLogPage(page) {
    logPagination.currentPage = page;
    const currentFilters = getCurrentLogFilters();
    if (Object.keys(currentFilters).length > 0) {
        filterLogs();
    } else {
        renderLogs();
    }
}

// 改变每页显示数量
function changeLogPageSize(size) {
    logPagination.pageSize = parseInt(size);
    logPagination.currentPage = 1;
    const currentFilters = getCurrentLogFilters();
    if (Object.keys(currentFilters).length > 0) {
        filterLogs();
    } else {
        renderLogs();
    }
}

// 显示日志详情
function showLogDetail(log) {
    const content = `
        <div class="log-detail">
            <div class="log-detail-item">
                <div class="log-detail-label">日志ID</div>
                <div class="log-detail-value">${log.id}</div>
            </div>
            <div class="log-detail-item">
                <div class="log-detail-label">时间</div>
                <div class="log-detail-value">${log.time}</div>
            </div>
            <div class="log-detail-item">
                <div class="log-detail-label">级别</div>
                <div class="log-detail-value">
                    <span class="log-type ${log.level}">${log.level.toUpperCase()}</span>
                </div>
            </div>
            <div class="log-detail-item">
                <div class="log-detail-label">类型</div>
                <div class="log-detail-value">
                    <span class="log-type ${log.type}">${log.type === 'system' ? '系统日志' : '门户日志'}</span>
                </div>
            </div>
            <div class="log-detail-item">
                <div class="log-detail-label">用户</div>
                <div class="log-detail-value">${log.user}</div>
            </div>
            <div class="log-detail-item">
                <div class="log-detail-label">IP地址</div>
                <div class="log-detail-value">${log.ip}</div>
            </div>
            <div class="log-detail-item">
                <div class="log-detail-label">消息</div>
                <div class="log-detail-value">${log.message}</div>
            </div>
            <div class="log-detail-item">
                <div class="log-detail-label">详细信息</div>
                <div class="log-detail-value">${log.details}</div>
            </div>
        </div>
    `;
    
    showModal('日志详情', content);
}

// 获取当前筛选条件
function getCurrentLogFilters() {
    const filters = {};
    
    const searchTerm = document.getElementById('log-search')?.value?.trim();
    if (searchTerm) filters.search = searchTerm;
    
    const levelFilter = document.getElementById('log-level-filter')?.value;
    if (levelFilter) filters.level = levelFilter;
    
    const typeFilter = document.getElementById('log-type-filter')?.value;
    if (typeFilter) filters.type = typeFilter;
    
    const dateStart = document.getElementById('log-date-start')?.value;
    if (dateStart) filters.dateStart = dateStart;
    
    const dateEnd = document.getElementById('log-date-end')?.value;
    if (dateEnd) filters.dateEnd = dateEnd;
    
    return filters;
}

// 增强版日志过滤
function filterLogs() {
    const filters = getCurrentLogFilters();
    let filteredLogs = logs;
    
    // 搜索过滤
    if (filters.search) {
        const searchTerm = filters.search.toLowerCase();
        filteredLogs = filteredLogs.filter(log => 
            log.message.toLowerCase().includes(searchTerm) ||
            log.user.toLowerCase().includes(searchTerm) ||
            log.ip.includes(searchTerm) ||
            log.details.toLowerCase().includes(searchTerm)
        );
    }
    
    // 级别过滤
    if (filters.level) {
        filteredLogs = filteredLogs.filter(log => log.level === filters.level);
    }
    
    // 类型过滤
    if (filters.type) {
        filteredLogs = filteredLogs.filter(log => log.type === filters.type);
    }
    
    // 日期范围过滤
    if (filters.dateStart) {
        filteredLogs = filteredLogs.filter(log => log.time >= filters.dateStart);
    }
    
    if (filters.dateEnd) {
        const endDate = filters.dateEnd + ' 23:59:59';
        filteredLogs = filteredLogs.filter(log => log.time <= endDate);
    }
    
    // 重置到第一页
    logPagination.currentPage = 1;
    
    renderLogs(filteredLogs);
}

// 处理日志搜索输入
function handleLogSearchInput() {
    const searchValue = document.getElementById('log-search').value;
    const clearBtn = document.getElementById('log-search-clear-btn');
    
    if (searchValue.trim()) {
        clearBtn.style.display = 'block';
    } else {
        clearBtn.style.display = 'none';
    }
}

// 触发日志搜索
function triggerLogSearch() {
    filterLogs();
    addSystemLog('info', '执行了日志搜索操作', '用户在日志页面执行了搜索操作');
}

// 重置日志筛选条件
function resetLogFilters() {
    document.getElementById('log-search').value = '';
    document.getElementById('log-level-filter').value = '';
    document.getElementById('log-type-filter').value = '';
    document.getElementById('log-date-start').value = '';
    document.getElementById('log-date-end').value = '';
    document.getElementById('log-search-clear-btn').style.display = 'none';
    
    logPagination.currentPage = 1;
    renderLogs();
    addSystemLog('info', '重置了日志筛选条件', '用户清除了所有日志筛选条件');
}

// 清除日志搜索
function clearLogSearch() {
    document.getElementById('log-search').value = '';
    document.getElementById('log-search-clear-btn').style.display = 'none';
    document.getElementById('log-search').focus();
    filterLogs();
}

// 导出日志功能
function exportLogs() {
    const filters = getCurrentLogFilters();
    let logsToExport = logs;
    
    // 应用当前筛选条件
    if (Object.keys(filters).length > 0) {
        if (filters.search) {
            const searchTerm = filters.search.toLowerCase();
            logsToExport = logsToExport.filter(log => 
                log.message.toLowerCase().includes(searchTerm) ||
                log.user.toLowerCase().includes(searchTerm) ||
                log.ip.includes(searchTerm) ||
                log.details.toLowerCase().includes(searchTerm)
            );
        }
        
        if (filters.level) {
            logsToExport = logsToExport.filter(log => log.level === filters.level);
        }
        
        if (filters.type) {
            logsToExport = logsToExport.filter(log => log.type === filters.type);
        }
        
        if (filters.dateStart) {
            logsToExport = logsToExport.filter(log => log.time >= filters.dateStart);
        }
        
        if (filters.dateEnd) {
            const endDate = filters.dateEnd + ' 23:59:59';
            logsToExport = logsToExport.filter(log => log.time <= endDate);
        }
    }
    
    // 生成CSV内容
    const csvHeader = 'ID,时间,级别,类型,用户,IP地址,消息,详细信息\n';
    const csvContent = logsToExport.map(log => {
        return `${log.id},"${log.time}","${log.level}","${log.type === 'system' ? '系统' : '门户'}","${log.user}","${log.ip}","${log.message.replace(/"/g, '""')}","${log.details.replace(/"/g, '""')}"`;
    }).join('\n');
    
    const csv = csvHeader + csvContent;
    
    // 创建下载链接
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
    const link = document.createElement('a');
    const url = URL.createObjectURL(blob);
    link.setAttribute('href', url);
    link.setAttribute('download', `系统日志_${new Date().toISOString().slice(0, 10)}.csv`);
    link.style.visibility = 'hidden';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    
    addSystemLog('info', `导出了${logsToExport.length}条日志记录`, '用户执行了日志导出操作');
}

// 清空所有日志
function clearAllLogs() {
    if (confirm('确定要清空所有日志吗？此操作不可恢复！')) {
        const logCount = logs.length;
        logs.length = 0; // 清空数组
        renderLogs();
        
        // 添加清空日志的记录
        addSystemLog('warning', `清空了${logCount}条历史日志记录`, '管理员执行了清空日志操作');
    }
}

// 切换日志图表显示
function toggleLogCharts() {
    const chartsContainer = document.getElementById('log-charts-container');
    const toggleBtn = document.getElementById('toggle-charts-btn');
    
    if (chartsContainer.style.display === 'none') {
        chartsContainer.style.display = 'block';
        toggleBtn.innerHTML = '<i class="fas fa-chart-bar"></i> 隐藏图表';
        renderLogCharts();
        addSystemLog('info', '显示了日志统计图表', '用户查看日志统计分析图表');
    } else {
        chartsContainer.style.display = 'none';
        toggleBtn.innerHTML = '<i class="fas fa-chart-bar"></i> 显示图表';
    }
}

// 渲染日志统计图表
function renderLogCharts() {
    renderLogLevelChart();
    renderLogTypeChart();
    renderLogTrendChart();
}

// 绘制日志级别分布饼图
function renderLogLevelChart() {
    const canvas = document.getElementById('log-level-chart');
    const ctx = canvas.getContext('2d');
    
    // 统计各级别日志数量
    const levelCounts = {
        info: logs.filter(log => log.level === 'info').length,
        warning: logs.filter(log => log.level === 'warning').length,
        error: logs.filter(log => log.level === 'error').length
    };
    
    const total = levelCounts.info + levelCounts.warning + levelCounts.error;
    if (total === 0) {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        ctx.fillStyle = '#666';
        ctx.font = '14px Arial';
        ctx.textAlign = 'center';
        ctx.fillText('暂无数据', canvas.width / 2, canvas.height / 2);
        return;
    }
    
    const colors = {
        info: '#17a2b8',
        warning: '#ffc107',
        error: '#dc3545'
    };
    
    const labels = {
        info: '信息',
        warning: '警告',
        error: '错误'
    };
    
    // 清空画布
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    
    // 绘制饼图
    const centerX = canvas.width / 2;
    const centerY = canvas.height / 2;
    const radius = Math.min(centerX, centerY) - 40;
    
    let currentAngle = -Math.PI / 2;
    
    Object.keys(levelCounts).forEach(level => {
        const count = levelCounts[level];
        if (count > 0) {
            const sliceAngle = (count / total) * 2 * Math.PI;
            
            // 绘制扇形
            ctx.beginPath();
            ctx.moveTo(centerX, centerY);
            ctx.arc(centerX, centerY, radius, currentAngle, currentAngle + sliceAngle);
            ctx.closePath();
            ctx.fillStyle = colors[level];
            ctx.fill();
            
            // 绘制标签
            const labelAngle = currentAngle + sliceAngle / 2;
            const labelX = centerX + Math.cos(labelAngle) * (radius + 20);
            const labelY = centerY + Math.sin(labelAngle) * (radius + 20);
            
            ctx.fillStyle = '#333';
            ctx.font = '12px Arial';
            ctx.textAlign = 'center';
            ctx.fillText(`${labels[level]}: ${count}`, labelX, labelY);
            
            currentAngle += sliceAngle;
        }
    });
}

// 绘制日志类型分布饼图
function renderLogTypeChart() {
    const canvas = document.getElementById('log-type-chart');
    const ctx = canvas.getContext('2d');
    
    // 统计各类型日志数量
    const typeCounts = {
        system: logs.filter(log => log.type === 'system').length,
        portal: logs.filter(log => log.type === 'portal').length
    };
    
    const total = typeCounts.system + typeCounts.portal;
    if (total === 0) {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        ctx.fillStyle = '#666';
        ctx.font = '14px Arial';
        ctx.textAlign = 'center';
        ctx.fillText('暂无数据', canvas.width / 2, canvas.height / 2);
        return;
    }
    
    const colors = {
        system: '#007bff',
        portal: '#28a745'
    };
    
    const labels = {
        system: '系统日志',
        portal: '门户日志'
    };
    
    // 清空画布
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    
    // 绘制饼图
    const centerX = canvas.width / 2;
    const centerY = canvas.height / 2;
    const radius = Math.min(centerX, centerY) - 40;
    
    let currentAngle = -Math.PI / 2;
    
    Object.keys(typeCounts).forEach(type => {
        const count = typeCounts[type];
        if (count > 0) {
            const sliceAngle = (count / total) * 2 * Math.PI;
            
            // 绘制扇形
            ctx.beginPath();
            ctx.moveTo(centerX, centerY);
            ctx.arc(centerX, centerY, radius, currentAngle, currentAngle + sliceAngle);
            ctx.closePath();
            ctx.fillStyle = colors[type];
            ctx.fill();
            
            // 绘制标签
            const labelAngle = currentAngle + sliceAngle / 2;
            const labelX = centerX + Math.cos(labelAngle) * (radius + 20);
            const labelY = centerY + Math.sin(labelAngle) * (radius + 20);
            
            ctx.fillStyle = '#333';
            ctx.font = '12px Arial';
            ctx.textAlign = 'center';
            ctx.fillText(`${labels[type]}: ${count}`, labelX, labelY);
            
            currentAngle += sliceAngle;
        }
    });
}

// 绘制24小时日志趋势图
function renderLogTrendChart() {
    const canvas = document.getElementById('log-trend-chart');
    const ctx = canvas.getContext('2d');
    
    // 获取过去24小时的数据
    const now = new Date();
    const hours = [];
    const hourCounts = [];
    
    for (let i = 23; i >= 0; i--) {
        const hour = new Date(now.getTime() - i * 60 * 60 * 1000);
        const hourStr = hour.getHours().toString().padStart(2, '0') + ':00';
        hours.push(hourStr);
        
        // 统计该小时的日志数量
        const count = logs.filter(log => {
            const logTime = new Date(log.time);
            return logTime.getHours() === hour.getHours() && 
                   logTime.getDate() === hour.getDate();
        }).length;
        hourCounts.push(count);
    }
    
    // 清空画布
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    
    const padding = 40;
    const chartWidth = canvas.width - 2 * padding;
    const chartHeight = canvas.height - 2 * padding;
    
    const maxCount = Math.max(...hourCounts, 1);
    
    // 绘制坐标轴
    ctx.strokeStyle = '#ddd';
    ctx.lineWidth = 1;
    
    // Y轴
    ctx.beginPath();
    ctx.moveTo(padding, padding);
    ctx.lineTo(padding, padding + chartHeight);
    ctx.stroke();
    
    // X轴
    ctx.beginPath();
    ctx.moveTo(padding, padding + chartHeight);
    ctx.lineTo(padding + chartWidth, padding + chartHeight);
    ctx.stroke();
    
    // 绘制数据线
    ctx.strokeStyle = '#007bff';
    ctx.lineWidth = 2;
    ctx.beginPath();
    
    hourCounts.forEach((count, index) => {
        const x = padding + (index / (hours.length - 1)) * chartWidth;
        const y = padding + chartHeight - (count / maxCount) * chartHeight;
        
        if (index === 0) {
            ctx.moveTo(x, y);
        } else {
            ctx.lineTo(x, y);
        }
        
        // 绘制数据点
        ctx.fillStyle = '#007bff';
        ctx.beginPath();
        ctx.arc(x, y, 3, 0, 2 * Math.PI);
        ctx.fill();
    });
    
    ctx.stroke();
    
    // 绘制标签
    ctx.fillStyle = '#666';
    ctx.font = '10px Arial';
    ctx.textAlign = 'center';
    
    // X轴标签（每4小时显示一次）
    hours.forEach((hour, index) => {
        if (index % 4 === 0) {
            const x = padding + (index / (hours.length - 1)) * chartWidth;
            ctx.fillText(hour, x, padding + chartHeight + 15);
        }
    });
    
    // Y轴标签
    ctx.textAlign = 'right';
    for (let i = 0; i <= 5; i++) {
        const value = Math.round((maxCount / 5) * i);
        const y = padding + chartHeight - (i / 5) * chartHeight;
        ctx.fillText(value.toString(), padding - 10, y + 3);
    }
}

// 更新类别筛选选项
function updateCategoryFilterOptions() {
    const categoryFilter = document.getElementById('category-filter');
    if (!categoryFilter) return;
    
    // 保存当前选中的值
    const currentValue = categoryFilter.value;
    
    // 清空现有选项，保留"全部类别"
    categoryFilter.innerHTML = '<option value="">全部类别</option>';
    
    // 添加类别选项
    categories.forEach(category => {
        const option = document.createElement('option');
        option.value = category.id;
        option.textContent = category.name;
        categoryFilter.appendChild(option);
    });
    
    // 恢复之前选中的值
    categoryFilter.value = currentValue;
}

// 系统筛选功能
function filterSystems() {
    const searchTerm = document.getElementById('system-search').value.toLowerCase();
    const categoryFilter = document.getElementById('category-filter').value;
    const statusFilter = document.getElementById('status-filter').value;
    
    let filteredSystems = systems.filter(system => {
        // 搜索过滤
        const matchesSearch = !searchTerm || 
            system.name.toLowerCase().includes(searchTerm) ||
            system.ip.toLowerCase().includes(searchTerm) ||
            system.username.toLowerCase().includes(searchTerm);
        
        // 类别过滤
        const matchesCategory = !categoryFilter || 
            system.categoryId.toString() === categoryFilter;
        
        // 状态过滤
        const matchesStatus = !statusFilter || 
            system.visible.toString() === statusFilter;
        
        return matchesSearch && matchesCategory && matchesStatus;
    });
    
    renderSystems(filteredSystems);
    
    // 记录筛选操作
    if (searchTerm || categoryFilter || statusFilter) {
        addLog('info', `执行系统筛选：搜索"${searchTerm}"，类别"${getCategoryName(categoryFilter)}"，状态"${getStatusName(statusFilter)}"`);
    }
}

// 清除筛选
function clearSystemFilters() {
    document.getElementById('system-search').value = '';
    document.getElementById('category-filter').value = '';
    document.getElementById('status-filter').value = '';
    
    renderSystems();
    addLog('info', '清除系统筛选条件');
}

// 辅助函数：获取类别名称
function getCategoryName(categoryId) {
    if (!categoryId) return '全部';
    const category = categories.find(c => c.id.toString() === categoryId);
    return category ? category.name : '未知';
}

// 辅助函数：获取状态名称
function getStatusName(status) {
    if (!status) return '全部';
    return status === 'true' ? '显示' : '隐藏';
}

// 处理搜索输入（仅显示/隐藏清除按钮）
function handleSearchInput() {
    const searchValue = document.getElementById('system-search').value;
    const clearBtn = document.getElementById('search-clear-btn');
    
    if (searchValue.trim()) {
        clearBtn.style.display = 'block';
    } else {
        clearBtn.style.display = 'none';
    }
}

// 触发搜索
function triggerSearch() {
    filterSystems();
    addLog('执行了系统搜索', 'info');
}

// 重置所有筛选条件
function resetAllFilters() {
    document.getElementById('system-search').value = '';
    document.getElementById('category-filter').value = '';
    document.getElementById('status-filter').value = '';
    document.getElementById('search-clear-btn').style.display = 'none';
    
    renderSystems();
    addLog('重置了所有筛选条件', 'info');
}

// 清除搜索输入
function clearSearchInput() {
    document.getElementById('system-search').value = '';
    document.getElementById('search-clear-btn').style.display = 'none';
    document.getElementById('system-search').focus();
    addLog('清除了搜索框内容', 'info');
}

// 新建访客模态框
function showAddUserModal() {
    const content = `
        <form id="user-form">
            <div class="form-group">
                <label>访客名</label>
                <input type="text" id="user-name" required>
            </div>
            <div class="form-group">
                <label>部门</label>
                <input type="text" id="user-department" required>
            </div>
            <div class="form-group">
                <label>登录账号</label>
                <input type="text" id="user-username" required placeholder="请输入登录账号">
            </div>
            <div class="form-group">
                <label>登录密码</label>
                <input type="password" id="user-password" required placeholder="请输入登录密码">
            </div>
            <div class="form-group">
                <label>状态</label>
                <select id="user-status">
                    <option value="active">启用</option>
                    <option value="inactive">禁用</option>
                </select>
            </div>
            <div class="form-actions">
                <button type="submit" class="btn btn-primary">保存</button>
                <button type="button" class="btn btn-secondary" onclick="closeModal()">取消</button>
            </div>
        </form>
    `;
    
    showModal('新建访客', content);
    
    document.getElementById('user-form').addEventListener('submit', function(e) {
        e.preventDefault();
        const userData = {
            name: document.getElementById('user-name').value,
            department: document.getElementById('user-department').value,
            username: document.getElementById('user-username').value,
            password: document.getElementById('user-password').value,
            status: document.getElementById('user-status').value
        };
        addUser(userData);
        closeModal();
    });
}

// 编辑访客
function editUser(id) {
    const user = users.find(u => u.id === id);
    if (!user) return;
    
    const content = `
        <form id="edit-user-form">
            <div class="form-group">
                <label>访客名</label>
                <input type="text" id="edit-user-name" value="${user.name}" required>
            </div>
            <div class="form-group">
                <label>部门</label>
                <input type="text" id="edit-user-department" value="${user.department}" required>
            </div>
            <div class="form-group">
                <label>登录账号</label>
                <input type="text" id="edit-user-username" value="${user.username || ''}" required placeholder="请输入登录账号">
            </div>
            <div class="form-group">
                <label>登录密码</label>
                <input type="password" id="edit-user-password" value="${user.password || ''}" required placeholder="请输入登录密码">
            </div>
            <div class="form-group">
                <label>状态</label>
                <select id="edit-user-status">
                    <option value="active" ${user.status === 'active' ? 'selected' : ''}>启用</option>
                    <option value="inactive" ${user.status === 'inactive' ? 'selected' : ''}>禁用</option>
                </select>
            </div>
            <div class="form-actions">
                <button type="submit" class="btn btn-primary">保存</button>
                <button type="button" class="btn btn-secondary" onclick="closeModal()">取消</button>
            </div>
        </form>
    `;
    
    showModal('编辑访客', content);
    
    document.getElementById('edit-user-form').addEventListener('submit', function(e) {
        e.preventDefault();
        const userData = {
            name: document.getElementById('edit-user-name').value,
            department: document.getElementById('edit-user-department').value,
            username: document.getElementById('edit-user-username').value,
            password: document.getElementById('edit-user-password').value,
            status: document.getElementById('edit-user-status').value
        };
        updateUser(id, userData);
        closeModal();
    });
}

// 管理访客系统绑定
function manageUserSystems(userId) {
    const user = users.find(u => u.id === userId);
    if (!user) return;
    
    const userBindings = userSystemBindings.filter(binding => binding.userId === userId);
    const systemOptions = systems.map(system => {
        const binding = userBindings.find(b => b.systemId === system.id);
        return {
            system,
            binding,
            checked: !!binding
        };
    });
    
    const systemCheckboxes = systemOptions.map(option => `
        <div class="system-card" data-system-id="${option.system.id}">
            <div class="system-card-header">
                <div class="system-checkbox-wrapper">
                    <input type="checkbox" value="${option.system.id}" ${option.checked ? 'checked' : ''} id="system-${option.system.id}">
                    <label for="system-${option.system.id}" class="system-name">${option.system.name}</label>
                </div>
                <div class="system-status ${option.checked ? 'active' : 'inactive'}">
                    <i class="fas ${option.checked ? 'fa-check-circle' : 'fa-circle'}"></i>
                    ${option.checked ? '已绑定' : '未绑定'}
                </div>
            </div>
            <div class="system-credentials ${option.binding ? 'show' : 'hide'}">
                <div class="credentials-row">
                    <div class="input-group">
                        <div class="input-icon user-icon"></div>
                        <input type="text" placeholder="请输入访客名" value="${option.binding ? option.binding.username : ''}" data-system-id="${option.system.id}" data-field="username" class="credential-input">
                    </div>
                    <div class="input-group">
                        <div class="input-icon password-icon"></div>
                        <input type="password" placeholder="请输入密码" value="${option.binding ? option.binding.password : ''}" data-system-id="${option.system.id}" data-field="password" class="credential-input">
                    </div>
                </div>
            </div>
        </div>
    `).join('');
    
    const content = `
        <form id="user-systems-form" class="modern-form">
            <div class="form-header">
                <div class="user-info-card">
                    <div class="user-avatar">
                        <i class="fas fa-user-circle"></i>
                    </div>
                    <div class="user-details">
                        <h4>${user.name}</h4>
                        <span class="user-department">${user.department}</span>
                    </div>
                </div>
                <div class="binding-summary">
                    <span class="summary-text">系统绑定管理</span>
                    <span class="binding-count">共 ${systemOptions.length} 个系统</span>
                </div>
            </div>
            <div class="systems-grid">
                ${systemCheckboxes}
            </div>
            <div class="form-actions-modern">
                <button type="button" class="btn btn-secondary-modern" onclick="closeModal()">
                    <i class="fas fa-times"></i> 取消
                </button>
                <button type="submit" class="btn btn-primary-modern">
                    <i class="fas fa-save"></i> 保存绑定
                </button>
            </div>
        </form>
    `;
    
    showModal('访客管理', content);
    
    // 添加复选框事件监听
    document.querySelectorAll('#user-systems-form input[type="checkbox"]').forEach(checkbox => {
        checkbox.addEventListener('change', function() {
            const systemCard = this.closest('.system-card');
            const credentialsDiv = systemCard.querySelector('.system-credentials');
            const statusDiv = systemCard.querySelector('.system-status');
            const statusIcon = statusDiv.querySelector('i');
            
            if (this.checked) {
                credentialsDiv.classList.remove('hide');
                credentialsDiv.classList.add('show');
                statusDiv.classList.remove('inactive');
                statusDiv.classList.add('active');
                statusIcon.className = 'fas fa-check-circle';
                statusDiv.innerHTML = '<i class="fas fa-check-circle"></i> 已绑定';
            } else {
                credentialsDiv.classList.remove('show');
                credentialsDiv.classList.add('hide');
                statusDiv.classList.remove('active');
                statusDiv.classList.add('inactive');
                statusIcon.className = 'fas fa-circle';
                statusDiv.innerHTML = '<i class="fas fa-circle"></i> 未绑定';
                // 清空输入框
                const inputs = credentialsDiv.querySelectorAll('input');
                inputs.forEach(input => input.value = '');
            }
        });
     });
    
    // 使用setTimeout确保DOM完全渲染后再添加事件监听器
    setTimeout(() => {
        const form = document.getElementById('user-systems-form');
        if (form) {
            form.addEventListener('submit', function(e) {
                e.preventDefault();
                console.log('保存访客系统绑定 - 表单提交');
                saveUserSystemBindings(userId);
                console.log('调用closeModal');
                closeModal();
            });
        }
    }, 100);
}

// 管理系统访客绑定
function manageSystemUsers(systemId) {
    const system = systems.find(s => s.id === systemId);
    if (!system) return;
    
    const systemBindings = userSystemBindings.filter(binding => binding.systemId === systemId);
    const userOptions = users.map(user => {
        const binding = systemBindings.find(b => b.userId === user.id);
        return {
            user,
            binding,
            checked: !!binding
        };
    });
    
    const userCheckboxes = userOptions.map(option => `
        <div class="user-card" data-user-id="${option.user.id}">
            <div class="user-card-header">
                <div class="user-checkbox-wrapper">
                    <input type="checkbox" value="${option.user.id}" ${option.checked ? 'checked' : ''} id="user-${option.user.id}">
                    <label for="user-${option.user.id}" class="user-name">${option.user.name}</label>
                    <span class="user-department">(${option.user.department})</span>
                </div>
                <div class="user-status ${option.checked ? 'active' : 'inactive'}">
                    <i class="fas ${option.checked ? 'fa-check-circle' : 'fa-circle'}"></i>
                    ${option.checked ? '已绑定' : '未绑定'}
                </div>
            </div>
            <div class="user-credentials ${option.binding ? 'show' : 'hide'}">
                <div class="credentials-row">
                    <div class="input-group">
                        <div class="input-icon user-icon"></div>
                        <input type="text" placeholder="请输入访客名" value="${option.binding ? option.binding.username : ''}" data-user-id="${option.user.id}" data-field="username" class="credential-input">
                    </div>
                    <div class="input-group">
                        <div class="input-icon password-icon"></div>
                        <input type="password" placeholder="请输入密码" value="${option.binding ? option.binding.password : ''}" data-user-id="${option.user.id}" data-field="password" class="credential-input">
                    </div>
                </div>
            </div>
        </div>
    `).join('');
    
    const content = `
        <form id="system-users-form" class="modern-form">
            <div class="form-header">
                <div class="system-info-card">
                    <div class="system-avatar">
                        <i class="fas fa-desktop"></i>
                    </div>
                    <div class="system-details">
                        <h4>${system.name}</h4>
                        <span class="system-category">${categories.find(c => c.id === system.categoryId)?.name || '未分类'}</span>
                    </div>
                </div>
                <div class="binding-summary">
                    <span class="summary-text">访客绑定管理</span>
                    <span class="binding-count">共 ${userOptions.length} 个访客</span>
                </div>
            </div>
            <div class="users-grid">
                ${userCheckboxes}
            </div>
            <div class="form-actions-modern">
                <button type="button" class="btn btn-secondary-modern" onclick="closeModal()">
                    <i class="fas fa-times"></i> 取消
                </button>
                <button type="submit" class="btn btn-primary-modern">
                    <i class="fas fa-save"></i> 保存绑定
                </button>
            </div>
        </form>
    `;
    
    showModal('管理系统访客', content);
    
    // 添加复选框事件监听
    document.querySelectorAll('#system-users-form input[type="checkbox"]').forEach(checkbox => {
        checkbox.addEventListener('change', function() {
            const userCard = this.closest('.user-card');
            const credentialsDiv = userCard.querySelector('.user-credentials');
            const statusDiv = userCard.querySelector('.user-status');
            const statusIcon = statusDiv.querySelector('i');
            
            if (this.checked) {
                credentialsDiv.classList.remove('hide');
                credentialsDiv.classList.add('show');
                statusDiv.classList.remove('inactive');
                statusDiv.classList.add('active');
                statusIcon.className = 'fas fa-check-circle';
                statusDiv.innerHTML = '<i class="fas fa-check-circle"></i> 已绑定';
            } else {
                credentialsDiv.classList.remove('show');
                credentialsDiv.classList.add('hide');
                statusDiv.classList.remove('active');
                statusDiv.classList.add('inactive');
                statusIcon.className = 'fas fa-circle';
                statusDiv.innerHTML = '<i class="fas fa-circle"></i> 未绑定';
                // 清空输入框
                const inputs = credentialsDiv.querySelectorAll('input');
                inputs.forEach(input => input.value = '');
            }
        });
    });
    
    // 使用setTimeout确保DOM完全渲染后再添加事件监听器
    setTimeout(() => {
        const form = document.getElementById('system-users-form');
        if (form) {
            form.addEventListener('submit', function(e) {
                e.preventDefault();
                console.log('保存系统访客绑定 - 表单提交');
                saveSystemUserBindings(systemId);
                console.log('调用closeModal');
                closeModal();
            });
        }
    }, 100);
}

// 数据操作函数
function addUser(userData) {
    const newId = Math.max(...users.map(u => u.id)) + 1;
    
    users.push({
        id: newId,
        ...userData
    });
    
    renderUsers();
    addLog('info', `新建访客：${userData.name}`);
}

function updateUser(id, userData) {
    const userIndex = users.findIndex(u => u.id === id);
    if (userIndex !== -1) {
        users[userIndex] = { id, ...userData };
        renderUsers();
        renderSystems(); // 更新系统列表中的访客显示
    addLog('info', `修改访客信息：${userData.name}`);
    }
}

function deleteUser(id) {
    if (confirm('确定要删除这个访客吗？删除后该访客的所有系统绑定也将被删除。')) {
        const user = users.find(u => u.id === id);
        users = users.filter(u => u.id !== id);
        
        // 删除相关的系统绑定
        userSystemBindings = userSystemBindings.filter(binding => binding.userId !== id);
        
        renderUsers();
        renderSystems();
        addLog('info', `删除访客：${user.name}`);
    }
}

// 保存访客系统绑定
function saveUserSystemBindings(userId) {
    const form = document.getElementById('user-systems-form');
    const checkboxes = form.querySelectorAll('input[type="checkbox"]');
    
    // 删除该访客的所有现有绑定
    userSystemBindings = userSystemBindings.filter(binding => binding.userId !== userId);
    
    checkboxes.forEach(checkbox => {
        if (checkbox.checked) {
            const systemId = parseInt(checkbox.value);
            const usernameInput = form.querySelector(`input[data-system-id="${systemId}"][data-field="username"]`);
            const passwordInput = form.querySelector(`input[data-system-id="${systemId}"][data-field="password"]`);
            
            if (usernameInput.value && passwordInput.value) {
                const newId = Math.max(0, ...userSystemBindings.map(b => b.id)) + 1;
                userSystemBindings.push({
                    id: newId,
                    userId: userId,
                    systemId: systemId,
                    username: usernameInput.value,
                    password: passwordInput.value
                });
            }
        }
    });
    
    renderUsers();
    renderSystems();
    addLog('info', '更新访客系统绑定');
}

// 保存系统访客绑定
function saveSystemUserBindings(systemId) {
    const form = document.getElementById('system-users-form');
    const checkboxes = form.querySelectorAll('input[type="checkbox"]');
    
    // 删除该系统的所有现有绑定
    userSystemBindings = userSystemBindings.filter(binding => binding.systemId !== systemId);
    
    checkboxes.forEach(checkbox => {
        if (checkbox.checked) {
            const userId = parseInt(checkbox.value);
            const usernameInput = form.querySelector(`input[data-user-id="${userId}"][data-field="username"]`);
            const passwordInput = form.querySelector(`input[data-user-id="${userId}"][data-field="password"]`);
            
            if (usernameInput.value && passwordInput.value) {
                const newId = Math.max(0, ...userSystemBindings.map(b => b.id)) + 1;
                userSystemBindings.push({
                    id: newId,
                    userId: userId,
                    systemId: systemId,
                    username: usernameInput.value,
                    password: passwordInput.value
                });
            }
        }
    });
    
    renderUsers();
    renderSystems();
    addLog('info', '更新系统访客绑定');
}

// 初始化时更新类别计数
updateCategoryCount();