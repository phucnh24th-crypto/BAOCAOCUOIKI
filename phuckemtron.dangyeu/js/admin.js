let products = JSON.parse(localStorage.getItem('adminProducts')) || [];
let editingProductId = null;

function getOrders() {
    let orders = localStorage.getItem('adminOrders');
    if (orders) return JSON.parse(orders);
    return [
        { id: '#ORD001', customer: 'Nguyễn Thị Hương', customerPhone: '0912345678', customerAddress: 'Hà Nội', products: 'Kem Trắng Da 24K x1', total: 1250000, status: 'Đã giao', date: '15/03/2024', time: '14:30', paymentMethod: 'COD' },
        { id: '#ORD002', customer: 'Trần Văn Nam', customerPhone: '0987654321', customerAddress: 'TP.HCM', products: 'Serum Vitamin C x2', total: 890000, status: 'Đang giao', date: '14/03/2024', time: '10:15', paymentMethod: 'MoMo' }
    ];
}

function getCustomers() {
    let customers = localStorage.getItem('adminCustomers');
    if (customers) return JSON.parse(customers);
    return [
        { id: 1, name: 'Nguyễn Thị Hương', email: 'huong@gmail.com', phone: '0912345678', address: 'Hà Nội', orders: 3, date: '01/01/2024' },
        { id: 2, name: 'Trần Văn Nam', email: 'nam@gmail.com', phone: '0987654321', address: 'TP.HCM', orders: 5, date: '15/01/2024' }
    ];
}

function getReviews() {
    let reviews = localStorage.getItem('adminReviews');
    if (reviews) return JSON.parse(reviews);
    return [
        { product: 'Kem Trắng Da 24K', customer: 'Nguyễn Thị Hương', rating: 5, content: 'Sản phẩm tuyệt vời!', date: '10/03/2024' }
    ];
}

function updateStats() {
    document.getElementById('totalProducts').innerText = products.length;
    document.getElementById('totalOrders').innerText = getOrders().length;
    document.getElementById('totalCustomers').innerText = getCustomers().length;
    let totalRevenue = getOrders().reduce((sum, o) => sum + o.total, 0);
    document.getElementById('totalRevenue').innerText = totalRevenue.toLocaleString('vi-VN') + '₫';
}

function renderProductsTable() {
    const tbody = document.getElementById('productsList');
    if (!tbody) return;
    if (products.length === 0) { tbody.innerHTML = '<tr><td colspan="7" style="text-align:center;">Chưa có sản phẩm</td></tr>'; return; }
    tbody.innerHTML = products.map(p => `
        <tr><td>${p.id}</td><td><img src="${p.image}" class="product-img" style="width:45px;height:45px;object-fit:cover;border-radius:8px;" onerror="this.src='https://via.placeholder.com/45x45/ff6b9d/white?text=NoImg'"></td>
        <td>${p.name}</td><td>${p.price.toLocaleString('vi-VN')}₫</td><td><span class="status-badge status-active">${p.category === 'cream' ? 'Kem trộn' : 'Trang điểm'}</span></td>
        <td>${p.rating} <i class="fas fa-star" style="color:#ffc107;"></i> (${p.reviewCount || 0})</td>
        <td class="action-buttons"><button class="action-btn edit-btn" onclick="editProduct(${p.id})"><i class="fas fa-edit"></i></button><button class="action-btn delete-btn" onclick="deleteProduct(${p.id})"><i class="fas fa-trash"></i></button></td>
    `).join('');
}

function renderRecentOrders() {
    const tbody = document.getElementById('recentOrders');
    if (!tbody) return;
    const orders = getOrders().slice(0, 5);
    tbody.innerHTML = orders.map(o => `<tr><td>${o.id}</td><td>${o.customer}</td><td>${o.total.toLocaleString('vi-VN')}₫</td><td><span class="status-badge ${o.status === 'Đã giao' ? 'status-active' : 'status-pending'}">${o.status}</span></td><td>${o.date}</td></tr>`).join('');
}

function renderOrdersTable() {
    const tbody = document.getElementById('ordersList');
    if (!tbody) return;
    const orders = getOrders();
    tbody.innerHTML = orders.map(o => `
        <tr><td><strong>${o.id}</strong></td><td>${o.customer}<br><small>📞 ${o.customerPhone || 'Chưa có'}</small><br><small>📍 ${o.customerAddress || 'Chưa có'}</small></td>
        <td style="max-width:200px;">${o.products}</td><td><strong style="color:#ff6b9d;">${o.total.toLocaleString('vi-VN')}₫</strong></td>
        <td><select onchange="updateOrderStatus('${o.id}', this.value)" class="status-select"><option value="Chờ xử lý" ${o.status === 'Chờ xử lý' ? 'selected' : ''}>⏳ Chờ xử lý</option><option value="Đang xử lý" ${o.status === 'Đang xử lý' ? 'selected' : ''}>🔄 Đang xử lý</option><option value="Đang giao" ${o.status === 'Đang giao' ? 'selected' : ''}>🚚 Đang giao</option><option value="Đã giao" ${o.status === 'Đã giao' ? 'selected' : ''}>✅ Đã giao</option><option value="Đã hủy" ${o.status === 'Đã hủy' ? 'selected' : ''}>❌ Đã hủy</option></select></td>
        <td>${o.date}<br><small>${o.time || ''}</small></td><td><button class="action-btn" onclick="viewOrderDetail('${o.id}')" style="color:#17a2b8;"><i class="fas fa-eye"></i></button><button class="action-btn delete-btn" onclick="deleteOrder('${o.id}')"><i class="fas fa-trash"></i></button></td></tr>
    `).join('');
}

function renderCustomersTable() {
    const tbody = document.getElementById('customersList');
    if (!tbody) return;
    const customers = getCustomers();
    tbody.innerHTML = customers.map(c => `<tr><td>${c.id}</td><td>${c.name}</td><td>${c.email}</td><td>${c.phone}</td><td>${c.address}</td><td>${c.orders}</td><td>${c.date}</td></tr>`).join('');
}

function renderReviewsTable() {
    const tbody = document.getElementById('reviewsList');
    if (!tbody) return;
    const reviews = getReviews();
    tbody.innerHTML = reviews.map((r, i) => `<tr><td>${r.product}</td><td>${r.customer}</td><td>${'★'.repeat(r.rating)}${'☆'.repeat(5-r.rating)}</td><td>${r.content}</td><td>${r.date}</td><td><button class="action-btn delete-btn" onclick="deleteReview(${i})"><i class="fas fa-trash"></i></button></td></tr>`).join('');
}

function openProductModal(id = null) {
    editingProductId = id;
    const modal = document.getElementById('productModal');
    document.getElementById('modalTitle').innerText = id ? 'Sửa sản phẩm' : 'Thêm sản phẩm mới';
    if (id) {
        const p = products.find(p => p.id === id);
        if (p) {
            document.getElementById('productName').value = p.name;
            document.getElementById('productPrice').value = p.price;
            document.getElementById('productOriginalPrice').value = p.originalPrice;
            document.getElementById('productCategory').value = p.category;
            document.getElementById('productRating').value = p.rating;
            document.getElementById('productImage').value = p.image;
            document.getElementById('productDescription').value = p.description || '';
            document.getElementById('productIngredients').value = p.ingredients || '';
            document.getElementById('productUsage').value = p.usage || '';
        }
    } else {
        document.getElementById('productName').value = '';
        document.getElementById('productPrice').value = '';
        document.getElementById('productOriginalPrice').value = '';
        document.getElementById('productCategory').value = 'cream';
        document.getElementById('productRating').value = '4.5';
        document.getElementById('productImage').value = '';
        document.getElementById('productDescription').value = '';
        document.getElementById('productIngredients').value = '';
        document.getElementById('productUsage').value = '';
    }
    modal.style.display = 'flex';
}

function closeProductModal() { document.getElementById('productModal').style.display = 'none'; editingProductId = null; }

function saveProduct() {
    const name = document.getElementById('productName').value;
    const price = parseInt(document.getElementById('productPrice').value);
    const originalPrice = parseInt(document.getElementById('productOriginalPrice').value);
    const category = document.getElementById('productCategory').value;
    const rating = parseFloat(document.getElementById('productRating').value);
    let image = document.getElementById('productImage').value || 'https://via.placeholder.com/400x400/ff6b9d/white?text=Product';
    const description = document.getElementById('productDescription').value;
    const ingredients = document.getElementById('productIngredients').value;
    const usage = document.getElementById('productUsage').value;
    
    if (!name || !price) { alert('Vui lòng nhập đầy đủ thông tin!'); return; }
    
    let products = JSON.parse(localStorage.getItem('adminProducts')) || [];
    
    if (editingProductId) {
        const index = products.findIndex(p => p.id === editingProductId);
        if (index !== -1) {
            products[index] = { ...products[index], name, price, originalPrice, category, rating, image, description, ingredients, usage };
        }
    } else {
        const newId = products.length > 0 ? Math.max(...products.map(p => p.id)) + 1 : 1;
        products.push({
            id: newId, name, price, originalPrice, category, rating, image,
            description, ingredients, usage, reviewCount: 0, badge: 'Mới',
            targetSkin: 'Mọi làn da', results: 'Kết quả sau 2-4 tuần'
        });
    }
    
    localStorage.setItem('adminProducts', JSON.stringify(products));
    
    // QUAN TRỌNG: Cập nhật lại biến products trong localStorage để index.html đọc được
    localStorage.setItem('products', JSON.stringify(products));
    
    closeProductModal();
    renderProductsTable();
    updateStats();
    showNotification('Đã lưu sản phẩm!');
}

function deleteProduct(id) { if (confirm('Xóa sản phẩm này?')) { products = products.filter(p => p.id !== id); localStorage.setItem('adminProducts', JSON.stringify(products)); renderProductsTable(); updateStats(); showNotification('Đã xóa sản phẩm!'); } }
function editProduct(id) { openProductModal(id); }
function updateOrderStatus(orderId, newStatus) { let orders = getOrders(); const index = orders.findIndex(o => o.id === orderId); if (index !== -1) { orders[index].status = newStatus; localStorage.setItem('adminOrders', JSON.stringify(orders)); showNotification(`Đã cập nhật đơn hàng ${orderId} thành ${newStatus}`); renderOrdersTable(); renderRecentOrders(); updateStats(); } }
function viewOrderDetail(orderId) { const order = getOrders().find(o => o.id === orderId); if (order) { alert(`📦 ĐƠN HÀNG ${orderId}\n\n👤 Khách: ${order.customer}\n📞 SĐT: ${order.customerPhone || 'Chưa có'}\n📍 Địa chỉ: ${order.customerAddress || 'Chưa có'}\n💰 Tổng: ${order.total.toLocaleString('vi-VN')}₫\n💳 Thanh toán: ${order.paymentMethod || 'COD'}\n📅 Ngày: ${order.date} ${order.time || ''}\n📌 Trạng thái: ${order.status}\n\n🛍️ Sản phẩm:\n${order.products}`); } }
function deleteOrder(orderId) { if (confirm(`Xóa đơn hàng ${orderId}?`)) { let orders = getOrders(); orders = orders.filter(o => o.id !== orderId); localStorage.setItem('adminOrders', JSON.stringify(orders)); renderOrdersTable(); renderRecentOrders(); updateStats(); showNotification('Đã xóa đơn hàng!'); } }
function deleteReview(index) { if (confirm('Xóa đánh giá này?')) { let reviews = getReviews(); reviews.splice(index, 1); localStorage.setItem('adminReviews', JSON.stringify(reviews)); renderReviewsTable(); showNotification('Đã xóa đánh giá!'); } }
function saveSettings() { localStorage.setItem('siteName', document.getElementById('siteName')?.value); localStorage.setItem('hotline', document.getElementById('hotline')?.value); localStorage.setItem('supportEmail', document.getElementById('supportEmail')?.value); localStorage.setItem('address', document.getElementById('address')?.value); showNotification('Đã lưu cài đặt!'); }
function saveProfile() { localStorage.setItem('adminUsername', document.getElementById('username')?.value); localStorage.setItem('adminEmail', document.getElementById('adminEmail')?.value); showNotification('Đã cập nhật hồ sơ!'); }
function showNotification(msg) { let div = document.createElement('div'); div.textContent = msg; div.style.cssText = `position:fixed;bottom:20px;right:20px;background:#ff6b9d;color:white;padding:12px 24px;border-radius:50px;z-index:1002;animation:fadeIn 0.3s;`; document.body.appendChild(div); setTimeout(() => div.remove(), 3000); }
function showTab(tabName) {
    // 1. Ẩn tất cả các tab
    document.querySelectorAll('.tab-content').forEach(tab => {
        tab.classList.remove('active');
    });
    
    // 2. Hiển thị tab được chọn
    const activeTab = document.getElementById(`${tabName}-tab`);
    if (activeTab) {
        activeTab.classList.add('active');
    }
    
    // 3. Cập nhật trạng thái active trên menu
    document.querySelectorAll('.menu-item').forEach(item => {
        item.classList.remove('active');
    });
    const activeMenuItem = document.querySelector(`.menu-item[data-tab="${tabName}"]`);
    if (activeMenuItem) {
        activeMenuItem.classList.add('active');
    }
    
    // 4. Cập nhật tiêu đề trên header
    const titles = {
        dashboard: 'Dashboard',
        products: 'Quản lý sản phẩm',
        orders: 'Quản lý đơn hàng',
        customers: 'Quản lý khách hàng',
        reviews: 'Quản lý đánh giá',
        contacts: 'Quản lý liên hệ',
        staff: 'Quản lý nhân viên',
        settings: 'Cài đặt chung',
        profile: 'Hồ sơ admin'
    };
    
    const headerTitle = document.querySelector('.header-title h1');
    if (headerTitle) {
        headerTitle.innerText = titles[tabName] || 'Dashboard';
    }
    
    // 5. Gọi các hàm render dữ liệu khi chuyển tab
    if (tabName === 'customers' && typeof renderCustomersTable === 'function') {
        renderCustomersTable();
    }
    if (tabName === 'contacts' && typeof renderContactsTable === 'function') {
        renderContactsTable();
    }
    if (tabName === 'staff' && typeof renderStaffTable === 'function') {
        renderStaffTable();
    }
    if (tabName === 'products' && typeof renderProductsTable === 'function') {
        renderProductsTable();
    }
    if (tabName === 'orders' && typeof renderOrdersTable === 'function') {
        renderOrdersTable();
    }
    if (tabName === 'reviews' && typeof renderReviewsTable === 'function') {
        renderReviewsTable();
    }
    if (tabName === 'settings' && typeof loadSettings === 'function') {
        loadSettings();
    }
    if (tabName === 'profile' && typeof loadProfile === 'function') {
        loadProfile();
    }
}
let orderChart, revenueChart;
function initCharts() {
    const ctx1 = document.getElementById('orderCanvas')?.getContext('2d');
    const ctx2 = document.getElementById('revenueCanvas')?.getContext('2d');
    if (ctx1 && !orderChart) orderChart = new Chart(ctx1, { type: 'line', data: { labels: ['T2', 'T3', 'T4', 'T5', 'T6', 'T7', 'CN'], datasets: [{ label: 'Đơn hàng', data: [12, 19, 15, 22, 28, 35, 42], borderColor: '#ff6b9d', backgroundColor: 'rgba(255,107,157,0.1)', tension: 0.4, fill: true }] }, options: { responsive: true } });
    if (ctx2 && !revenueChart) revenueChart = new Chart(ctx2, { type: 'doughnut', data: { labels: ['Kem trộn', 'Trang điểm'], datasets: [{ data: [65, 35], backgroundColor: ['#ff6b9d', '#ffc107'], borderWidth: 0 }] }, options: { responsive: true } });
}

document.addEventListener('DOMContentLoaded', () => {
    updateStats(); renderProductsTable(); renderRecentOrders(); renderOrdersTable(); renderCustomersTable(); renderReviewsTable(); initCharts();
    document.getElementById('menuToggle')?.addEventListener('click', () => document.getElementById('sidebar').classList.toggle('show'));
    document.querySelectorAll('.menu-item').forEach(item => { item.addEventListener('click', (e) => { e.preventDefault(); const tab = item.getAttribute('data-tab'); if (tab) showTab(tab); }); });
    window.onclick = function(event) { const modal = document.getElementById('productModal'); if (event.target === modal) closeProductModal(); };
});

const adminStyle = document.createElement('style');
adminStyle.textContent = `.status-select { padding: 5px 10px; border: 1px solid #ddd; border-radius: 20px; } .tab-content { display: none; } .tab-content.active { display: block; } .action-btn { background: none; border: none; cursor: pointer; font-size: 16px; margin: 0 3px; } .edit-btn { color: #ffc107; } .delete-btn { color: #dc3545; } .product-img { width: 45px; height: 45px; object-fit: cover; border-radius: 8px; } .status-badge { display: inline-block; padding: 4px 10px; border-radius: 20px; font-size: 11px; } .status-active { background: #e8f5e9; color: #2e7d32; } .status-pending { background: #fff3e0; color: #ed6c02; }`;
document.head.appendChild(adminStyle);
// ==================== QUẢN LÝ LIÊN HỆ ====================
function renderContactsTable() {
    const tbody = document.getElementById('contactsList');
    if (!tbody) return;
    
    let contacts = JSON.parse(localStorage.getItem('contactMessages')) || [];
    
    if(contacts.length === 0) {
        tbody.innerHTML = '<tr><td colspan="8" style="text-align:center;">Chưa có tin nhắn nào</td></tr>';
        return;
    }
    
    tbody.innerHTML = contacts.map(contact => `
        <tr>
            <td>${contact.id}</td>
            <td>${contact.name}</td>
            <td>${contact.email}</td>
            <td>${contact.phone || 'Không có'}</td>
            <td style="max-width:200px;">${contact.message.substring(0, 40)}${contact.message.length > 40 ? '...' : ''}</td>
            <td>${contact.date}</td>
            <td><span class="status-badge ${contact.status === 'Chưa đọc' ? 'status-pending' : 'status-active'}">${contact.status}</span></td>
            <td class="action-buttons">
                <button class="action-btn" onclick="viewContactDetail(${contact.id})" style="color:#17a2b8;"><i class="fas fa-eye"></i></button>
                <button class="action-btn delete-btn" onclick="deleteContact(${contact.id})"><i class="fas fa-trash"></i></button>
            </td>
        </tr>
    `).join('');
}

function viewContactDetail(id) {
    let contacts = JSON.parse(localStorage.getItem('contactMessages')) || [];
    const contact = contacts.find(c => c.id === id);
    if(contact) {
        contact.status = 'Đã đọc';
        localStorage.setItem('contactMessages', JSON.stringify(contacts));
        renderContactsTable();
        alert(`📩 THÔNG TIN LIÊN HỆ\n\n👤 Họ tên: ${contact.name}\n📧 Email: ${contact.email}\n📞 SĐT: ${contact.phone || 'Không có'}\n📅 Ngày gửi: ${contact.date}\n\n💬 Nội dung:\n${contact.message}`);
    }
}

function deleteContact(id) {
    if(confirm('Xóa tin nhắn này?')) {
        let contacts = JSON.parse(localStorage.getItem('contactMessages')) || [];
        contacts = contacts.filter(c => c.id !== id);
        localStorage.setItem('contactMessages', JSON.stringify(contacts));
        renderContactsTable();
        showNotification('Đã xóa tin nhắn!');
    }
}

function deleteAllContacts() {
    if(confirm('Xóa TẤT CẢ tin nhắn?')) {
        localStorage.setItem('contactMessages', JSON.stringify([]));
        renderContactsTable();
        showNotification('Đã xóa tất cả tin nhắn!');
    }
}

// Gọi render khi tab được chọn
document.querySelector('.menu-item[data-tab="contacts"]')?.addEventListener('click', () => {
    renderContactsTable();
});
// ==================== QUẢN LÝ NHÂN VIÊN ====================
let editingStaffId = null;

function renderStaffTable() {
    const tbody = document.getElementById('staffList');
    if (!tbody) return;
    let staffs = JSON.parse(localStorage.getItem('staffs')) || [];
    if(staffs.length === 0) {
        tbody.innerHTML = '</td><td colspan="7" style="text-align:center;">Chưa có nhân viên nào</td><tr>';
        return;
    }
    tbody.innerHTML = staffs.map(s => `
        <tr>
            <td>${s.id}</td>
            <td><img src="${s.avatar}" style="width:45px;height:45px;object-fit:cover;border-radius:50%;" onerror="this.src='https://via.placeholder.com/45'"></td>
            <td>${s.name}</td>
            <td>${s.email}</td>
            <td>${s.phone || '---'}</td>
            <td>${s.role}</td>
            <td class="action-buttons">
                <button class="action-btn edit-btn" onclick="editStaff(${s.id})"><i class="fas fa-edit"></i></button>
                <button class="action-btn delete-btn" onclick="deleteStaff(${s.id})"><i class="fas fa-trash"></i></button>
            </td>
        </tr>
    `).join('');
}

function openStaffModal(id = null) {
    editingStaffId = id;
    const modal = document.getElementById('staffModal');
    document.getElementById('staffModalTitle').innerText = id ? 'Sửa nhân viên' : 'Thêm nhân viên mới';
    if(id) {
        let staffs = JSON.parse(localStorage.getItem('staffs')) || [];
        const staff = staffs.find(s => s.id === id);
        if(staff) {
            document.getElementById('staffName').value = staff.name;
            document.getElementById('staffEmail').value = staff.email;
            document.getElementById('staffPhone').value = staff.phone;
            document.getElementById('staffRole').value = staff.role;
            document.getElementById('staffAvatar').value = staff.avatar;
            previewStaffAvatar();
        }
    } else {
        document.getElementById('staffName').value = '';
        document.getElementById('staffEmail').value = '';
        document.getElementById('staffPhone').value = '';
        document.getElementById('staffRole').value = '';
        document.getElementById('staffAvatar').value = '';
        document.getElementById('staffAvatarPreview').innerHTML = '';
    }
    modal.style.display = 'flex';
}

function closeStaffModal() {
    document.getElementById('staffModal').style.display = 'none';
    editingStaffId = null;
}

function previewStaffAvatar() {
    let url = document.getElementById('staffAvatar').value;
    let previewDiv = document.getElementById('staffAvatarPreview');
    if(url) {
        previewDiv.innerHTML = `<img src="${url}" style="max-width:100px; border-radius:10px;" onerror="this.src='https://via.placeholder.com/100'">`;
    } else {
        previewDiv.innerHTML = '';
    }
}

function saveStaff() {
    let name = document.getElementById('staffName').value;
    let email = document.getElementById('staffEmail').value;
    let phone = document.getElementById('staffPhone').value;
    let role = document.getElementById('staffRole').value;
    let avatar = document.getElementById('staffAvatar').value || 'https://via.placeholder.com/100';
    if(!name || !email || !role) {
        alert('Vui lòng điền đầy đủ họ tên, email và chức vụ!');
        return;
    }
    let staffs = JSON.parse(localStorage.getItem('staffs')) || [];
    if(editingStaffId) {
        let index = staffs.findIndex(s => s.id === editingStaffId);
        if(index !== -1) {
            staffs[index] = { ...staffs[index], name, email, phone, role, avatar };
        }
    } else {
        let newId = staffs.length > 0 ? Math.max(...staffs.map(s => s.id)) + 1 : 1;
        staffs.push({ id: newId, name, email, phone, role, avatar });
    }
    localStorage.setItem('staffs', JSON.stringify(staffs));
    closeStaffModal();
    renderStaffTable();
    alert('Đã lưu nhân viên!');
}

function editStaff(id) {
    openStaffModal(id);
}

function deleteStaff(id) {
    if(confirm('Bạn có chắc muốn xóa nhân viên này không?')) {
        let staffs = JSON.parse(localStorage.getItem('staffs')) || [];
        staffs = staffs.filter(s => s.id !== id);
        localStorage.setItem('staffs', JSON.stringify(staffs));
        renderStaffTable();
        alert('Đã xóa nhân viên!');
    }
}

// Gọi render khi chuyển tab
document.querySelector('.menu-item[data-tab="staff"]')?.addEventListener('click', () => renderStaffTable());
function previewProductImage() {
    let url = document.getElementById('productImage').value;
    let previewDiv = document.getElementById('productImagePreview');
    if(url) {
        previewDiv.innerHTML = `<img src="${url}" style="max-width:100px; border-radius:10px;" onerror="this.src='https://via.placeholder.com/100'">`;
    } else {
        previewDiv.innerHTML = '';
    }
}
// ==================== QUẢN LÝ NHÂN VIÊN ====================
function renderStaffTable() {
    let tbody = document.getElementById('staffList');
    if(!tbody) return;
    let staffs = JSON.parse(localStorage.getItem('staffs')) || [];
    if(staffs.length === 0) {
        tbody.innerHTML = '<tr><td colspan="7" style="text-align:center;">Chưa có nhân viên nào</td></tr>';
        return;
    }
    tbody.innerHTML = staffs.map(s => `
        <tr>
            <td>${s.id}</td>
            <td><img src="${s.avatar || 'https://via.placeholder.com/40'}" width="40" height="40" style="border-radius:50%; object-fit:cover;"></td>
            <td>${s.name}</td>
            <td>${s.email}</td>
            <td>${s.phone || '---'}</td>
            <td>${s.role}</td>
            <td><button onclick="editStaff(${s.id})">Sửa</button> <button onclick="deleteStaff(${s.id})">Xóa</button></td>
        </tr>
    `).join('');
}

function openStaffModal(id = null) {
    window.editingStaffId = id;
    let modal = document.getElementById('staffModal');
    document.getElementById('staffModalTitle').innerText = id ? 'Sửa nhân viên' : 'Thêm nhân viên';
    if(id) {
        let staffs = JSON.parse(localStorage.getItem('staffs')) || [];
        let s = staffs.find(x => x.id == id);
        if(s) {
            document.getElementById('staffName').value = s.name;
            document.getElementById('staffEmail').value = s.email;
            document.getElementById('staffPhone').value = s.phone;
            document.getElementById('staffRole').value = s.role;
            document.getElementById('staffAvatar').value = s.avatar;
        }
    } else {
        document.getElementById('staffName').value = '';
        document.getElementById('staffEmail').value = '';
        document.getElementById('staffPhone').value = '';
        document.getElementById('staffRole').value = '';
        document.getElementById('staffAvatar').value = '';
    }
    modal.style.display = 'flex';
}

function closeStaffModal() {
    document.getElementById('staffModal').style.display = 'none';
    window.editingStaffId = null;
}

function saveStaff() {
    let name = document.getElementById('staffName').value;
    let email = document.getElementById('staffEmail').value;
    let phone = document.getElementById('staffPhone').value;
    let role = document.getElementById('staffRole').value;
    let avatar = document.getElementById('staffAvatar').value || 'https://via.placeholder.com/40';
    if(!name || !email || !role) {
        alert('Vui lòng nhập đủ họ tên, email và chức vụ');
        return;
    }
    let staffs = JSON.parse(localStorage.getItem('staffs')) || [];
    if(window.editingStaffId) {
        let idx = staffs.findIndex(s => s.id == window.editingStaffId);
        if(idx !== -1) staffs[idx] = { ...staffs[idx], name, email, phone, role, avatar };
    } else {
        let newId = staffs.length ? Math.max(...staffs.map(s => s.id)) + 1 : 1;
        staffs.push({ id: newId, name, email, phone, role, avatar });
    }
    localStorage.setItem('staffs', JSON.stringify(staffs));
    closeStaffModal();
    renderStaffTable();
}

function editStaff(id) {
    openStaffModal(id);
}

function deleteStaff(id) {
    if(confirm('Xóa nhân viên này?')) {
        let staffs = JSON.parse(localStorage.getItem('staffs')) || [];
        staffs = staffs.filter(s => s.id != id);
        localStorage.setItem('staffs', JSON.stringify(staffs));
        renderStaffTable();
    }
}
// ==================== QUẢN LÝ KHÁCH HÀNG ====================
function renderCustomersTable() {
    const tbody = document.getElementById('customersList');
    if (!tbody) return;
    
    let users = JSON.parse(localStorage.getItem('users')) || [];
    
    if (users.length === 0) {
        tbody.innerHTML = '<tr><td colspan="6" style="text-align:center;">Chưa có khách hàng nào đăng ký</td></tr>';
        return;
    }
    
    tbody.innerHTML = users.map(user => `
        <tr>
            <td>${user.id}</td>
            <td>${user.name || '---'}</td>
            <td>${user.email}</td>
            <td>${user.phone || '---'}</td>
            <td>${user.createdAt || '---'}</td>
            <td class="action-buttons">
                <button class="action-btn delete-btn" onclick="deleteCustomer(${user.id})" title="Xóa tài khoản"><i class="fas fa-trash"></i></button>
            </td>
        </tr>
    `).join('');
}

function deleteCustomer(id) {
    if (confirm('Xóa tài khoản khách hàng này?')) {
        let users = JSON.parse(localStorage.getItem('users')) || [];
        let orders = JSON.parse(localStorage.getItem('adminOrders')) || [];
        
        // Xóa người dùng
        users = users.filter(u => u.id !== id);
        localStorage.setItem('users', JSON.stringify(users));
        
        // Xóa luôn đơn hàng của người dùng đó (nếu muốn giữ lại thì bỏ dòng này)
        // orders = orders.filter(o => o.customerEmail !== user.email);
        // localStorage.setItem('adminOrders', JSON.stringify(orders));
        
        renderCustomersTable();
        showNotification('Đã xóa tài khoản khách hàng!');
    }
}

function deleteAllCustomers() {
    if (confirm('Xóa TẤT CẢ tài khoản khách hàng?')) {
        localStorage.setItem('users', JSON.stringify([]));
        renderCustomersTable();
        showNotification('Đã xóa tất cả tài khoản khách hàng!');
    }
}

// Gọi render khi chuyển tab
document.querySelector('.menu-item[data-tab="customers"]')?.addEventListener('click', () => {
    renderCustomersTable();
});