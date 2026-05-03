// ==================== KHỞI TẠO SẢN PHẨM ====================
let products = JSON.parse(localStorage.getItem('adminProducts')) || [];

// Nếu chưa có dữ liệu thì tạo mảng mặc định
if(products.length === 0) {
    products = [
        { id: 1, name: "Kem Trộn Trắng Da 24K Gold", price: 1250000, originalPrice: 1890000, image: "images/product1.png", category: "cream", rating: 4.9, reviewCount: 234, badge: "🔥 HOT", description: "Kem trộn cao cấp với vàng 24K", ingredients: "Vàng 24K, Collagen", usage: "Thoa 2 lần/ngày", targetSkin: "Da nám, da sạm màu", results: "Trắng hồng sau 2 tuần" },
        { id: 2, name: "Kem Trộn Phục Hồi Da Hư Tổn", price: 1850000, originalPrice: 2850000, image: "images/product2.png", category: "cream", rating: 4.9, reviewCount: 187, badge: "👑 PREMIUM", description: "Kem phục hồi chuyên sâu", ingredients: "Bạch kim nano, Peptide", usage: "Thoa một lớp mỏng mỗi tối", targetSkin: "Da hư tổn", results: "Phục hồi 80% sau 3 tuần" },
        { id: 3, name: "Kem Nền Luxury Matte", price: 1250000, originalPrice: 1850000, image: "images/product3.png", category: "makeup", rating: 4.9, reviewCount: 567, badge: "🎨 MAKEUP", description: "Kem nền cao cấp", ingredients: "Hyaluronic Acid, Vitamin E", usage: "Thoa đều lên da", targetSkin: "Da dầu, da hỗn hợp", results: "Lớp nền hoàn hảo" },
        { id: 4, name: "Son Môi Lì Velvet Matte", price: 590000, originalPrice: 890000, image: "images/product4.png", category: "makeup", rating: 4.9, reviewCount: 1234, badge: "💄 SON LÌ", description: "Son môi lì cao cấp", ingredients: "Dầu jojoba, vitamin E", usage: "Thoa trực tiếp lên môi", targetSkin: "Mọi tông môi", results: "Đôi môi quyến rũ" },
        { id: 5, name: "Serum Xóa Mờ Vết Thâm", price: 490000, originalPrice: 690000, image: "images/product5.png", category: "serum", rating: 4.8, reviewCount: 892, badge: "✨ HOT", description: "Serum đặc trị thâm", ingredients: "Tranexamic Acid, Alpha Arbutin", usage: "Thoa 2-3 giọt", targetSkin: "Da thâm nám", results: "Da sáng đều sau 3 tuần" },
        { id: 6, name: "Phấn Phủ Cao Cấp Translucent", price: 890000, originalPrice: 1290000, image: "images/product6.png", category: "makeup", rating: 4.8, reviewCount: 434, badge: "✨ PHẤN PHỦ", description: "Phấn phủ trong suốt", ingredients: "Silica, Vitamin E", usage: "Dùng cọ phủ nhẹ", targetSkin: "Da dầu, da hỗn hợp", results: "Lớp nền lì mịn" },
        { id: 7, name: "Kem Trộn Nám Sâu Diamond", price: 2250000, originalPrice: 3500000, image: "images/product7.png", category: "cream", rating: 5.0, reviewCount: 156, badge: "💎 KIM CƯƠNG", description: "Đặc trị nám sâu", ingredients: "Kim cương nano, Tranexamic Acid", usage: "Thoa tập trung vào vùng nám", targetSkin: "Nám sâu", results: "Nám mờ 70% sau 4 tuần" },
        { id: 8, name: "Cushion Cao Cấp Glow", price: 990000, originalPrice: 1490000, image: "images/product8.png", category: "makeup", rating: 4.8, reviewCount: 678, badge: "✨ CUSHION", description: "Cushion dưỡng ẩm", ingredients: "Hyaluronic Acid, Niacinamide", usage: "Dùng bông tán đều", targetSkin: "Da khô, da thường", results: "Làn da căng bóng" },
        { id: 9, name: "Mặt Nạ Phục Hồi Đêm", price: 380000, originalPrice: 580000, image: "images/product9.png", category: "mask", rating: 4.7, reviewCount: 345, badge: "🌙 MẶT NẠ", description: "Mặt nạ ngủ phục hồi", ingredients: "Retinol, Bakuchiol", usage: "Thoa trước khi ngủ", targetSkin: "Da mệt mỏi", results: "Da tươi mới sau 1 đêm" }
    ];
    localStorage.setItem('adminProducts', JSON.stringify(products));
    localStorage.setItem('products', JSON.stringify(products));
}

// Đồng bộ products trong localStorage
localStorage.setItem('products', JSON.stringify(products));

// ==================== HÀM TIỆN ÍCH ====================
function formatPrice(price) {
    return price.toLocaleString('vi-VN') + '₫';
}

function renderStars(rating) {
    let stars = '';
    for (let i = 1; i <= 5; i++) {
        if (i <= rating) stars += '<i class="fas fa-star"></i>';
        else if (i - 0.5 <= rating) stars += '<i class="fas fa-star-half-alt"></i>';
        else stars += '<i class="far fa-star"></i>';
    }
    return stars;
}

function showNotification(msg) {
    let d = document.createElement('div');
    d.textContent = msg;
    d.style.cssText = 'position:fixed;bottom:20px;right:20px;background:#ff6b9d;color:white;padding:12px 24px;border-radius:50px;z-index:1002;animation:fadeIn 0.3s;';
    document.body.appendChild(d);
    setTimeout(() => d.remove(), 3000);
}

function updateCartCount() {
    let cart = JSON.parse(localStorage.getItem('cart')) || [];
    let count = cart.reduce((s, i) => s + i.quantity, 0);
    document.querySelectorAll('.cart-count').forEach(el => el.textContent = count);
}

// ==================== HIỂN THỊ SẢN PHẨM ====================
function displayProducts(category = 'all') {
    const productList = document.getElementById('product-list');
    if (!productList) return;
    
    // Lấy dữ liệu mới nhất từ localStorage
    let allProducts = JSON.parse(localStorage.getItem('products')) || products;
    
    let filtered;
    if (category === 'all') {
        filtered = allProducts;
    } else {
        filtered = allProducts.filter(p => p.category === category);
    }
    
    if (filtered.length === 0) {
        productList.innerHTML = `<div style="text-align:center; padding:60px;"><i class="fas fa-box-open"></i><h3>Không có sản phẩm</h3></div>`;
        return;
    }
    
    productList.innerHTML = filtered.map(p => `
        <div class="product-card" onclick="viewProductDetail(${p.id})">
            ${p.badge ? `<div class="product-badge">${p.badge}</div>` : ''}
            <img src="${p.image}" class="product-image" onerror="this.src='https://via.placeholder.com/400x400/ff6b9d/white?text=No+Image'">
            <div class="product-info">
                <h3 class="product-title">${p.name}</h3>
                <div class="rating">${renderStars(p.rating)} <span style="color:#999; font-size:12px;">(${p.reviewCount})</span></div>
                <div class="product-price">${formatPrice(p.price)} <span class="original-price">${formatPrice(p.originalPrice)}</span></div>
                <div class="product-target"><i class="fas fa-check-circle"></i> ${p.targetSkin.substring(0, 35)}</div>
                <button class="btn-add-cart" onclick="event.stopPropagation(); addToCart(${p.id})">Thêm vào giỏ</button>
            </div>
        </div>
    `).join('');
}
// ==================== GIỎ HÀNG ====================
function addToCart(id) {
    let allProducts = JSON.parse(localStorage.getItem('products')) || products;
    const p = allProducts.find(p => p.id === id);
    if (!p) return;
    let cart = JSON.parse(localStorage.getItem('cart')) || [];
    let existing = cart.find(i => i.id === id);
    if (existing) existing.quantity++;
    else cart.push({ id: p.id, name: p.name, price: p.price, image: p.image, quantity: 1 });
    localStorage.setItem('cart', JSON.stringify(cart));
    updateCartCount();
    showNotification('✓ Đã thêm vào giỏ hàng!');
}

// ==================== XEM CHI TIẾT ====================
function viewProductDetail(id) {
    let allProducts = JSON.parse(localStorage.getItem('products')) || products;
    const p = allProducts.find(p => p.id === id);
    if (p) {
        localStorage.setItem('currentProduct', JSON.stringify(p));
        window.location.href = `product-detail.html?id=${id}`;
    } else {
        alert('Không tìm thấy sản phẩm!');
    }
}

// ==================== TÌM KIẾM ====================
function searchProducts(keyword) {
    if (!keyword || keyword.trim() === '') return [];
    const term = keyword.toLowerCase().trim();
    let allProducts = JSON.parse(localStorage.getItem('products')) || products;
    return allProducts.filter(p => p.name.toLowerCase().includes(term) || p.description.toLowerCase().includes(term) || p.targetSkin.toLowerCase().includes(term));
}

function showSearchResults() {
    const keyword = document.getElementById('searchInput')?.value;
    const container = document.getElementById('searchResults');
    if (!container) return;
    if (!keyword || keyword.trim() === '') {
        container.classList.remove('show');
        displayProducts('all');
        return;
    }
    const results = searchProducts(keyword);
    if (results.length === 0) {
        container.innerHTML = `<div class="search-result-empty">😔 Không tìm thấy "${keyword}"</div>`;
        container.classList.add('show');
        displayProducts([]);
        return;
    }
    container.innerHTML = results.slice(0, 6).map(p => `
        <div class="search-result-item" onclick="viewProductDetail(${p.id})">
            <img src="${p.image}" class="search-result-img" onerror="this.src='https://via.placeholder.com/45x45/ff6b9d/white?text=NoImg'">
            <div class="search-result-info">
                <h4>${p.name}</h4>
                <p>${formatPrice(p.price)}</p>
            </div>
        </div>
    `).join('');
    container.classList.add('show');
    displayProducts(results);
}

function hideSearchResults() {
    setTimeout(() => {
        document.getElementById('searchResults')?.classList.remove('show');
    }, 200);
}

// ==================== BỘ LỌC GIÁ ====================
function initPriceSlider() {
    const minSlider = document.getElementById('priceMinSlider');
    const maxSlider = document.getElementById('priceMaxSlider');
    const minDisplay = document.getElementById('minPriceDisplay');
    const maxDisplay = document.getElementById('maxPriceDisplay');
    if (!minSlider || !maxSlider) return;
    function updateMin() {
        let minVal = parseInt(minSlider.value);
        let maxVal = parseInt(maxSlider.value);
        if (minVal > maxVal) minSlider.value = maxVal;
        minDisplay.textContent = parseInt(minSlider.value).toLocaleString('vi-VN') + '₫';
    }
    function updateMax() {
        let minVal = parseInt(minSlider.value);
        let maxVal = parseInt(maxSlider.value);
        if (maxVal < minVal) maxSlider.value = minVal;
        maxDisplay.textContent = parseInt(maxSlider.value).toLocaleString('vi-VN') + '₫';
    }
    minSlider.addEventListener('input', updateMin);
    maxSlider.addEventListener('input', updateMax);
    updateMin();
    updateMax();
}

function applyFilters() {
    const selectedCat = document.querySelector('input[name="category"]:checked')?.value || 'all';
    let minPrice = parseInt(document.getElementById('priceMinSlider')?.value) || 0;
    let maxPrice = parseInt(document.getElementById('priceMaxSlider')?.value) || 3000000;
    const selectedRatings = [];
    document.querySelectorAll('.rating-option input:checked').forEach(cb => selectedRatings.push(parseInt(cb.value)));
    
    let allProducts = JSON.parse(localStorage.getItem('products')) || products;
    let filtered = [...allProducts];
    if (selectedCat !== 'all') filtered = filtered.filter(p => p.category === selectedCat);
    filtered = filtered.filter(p => p.price >= minPrice && p.price <= maxPrice);
    if (selectedRatings.length > 0) {
        const minRating = Math.min(...selectedRatings);
        filtered = filtered.filter(p => p.rating >= minRating);
    }
    displayProductsCustom(filtered);
}

function resetFilters() {
    document.querySelector('input[value="all"]').checked = true;
    const minSlider = document.getElementById('priceMinSlider');
    const maxSlider = document.getElementById('priceMaxSlider');
    if (minSlider) minSlider.value = 0;
    if (maxSlider) maxSlider.value = 3000000;
    document.querySelectorAll('.rating-option input').forEach(cb => cb.checked = false);
    initPriceSlider();
    displayProducts('all');
}

function displayProductsCustom(productsToShow) {
    const container = document.getElementById('product-list');
    if (!container) return;
    if (productsToShow.length === 0) {
        container.innerHTML = `<div style="text-align:center; padding:60px;"><i class="fas fa-box-open"></i><h3>Không có sản phẩm</h3></div>`;
        return;
    }
    container.innerHTML = productsToShow.map(p => `
        <div class="product-card" onclick="viewProductDetail(${p.id})">
            ${p.badge ? `<div class="product-badge">${p.badge}</div>` : ''}
            <img src="${p.image}" class="product-image" onerror="this.src='https://via.placeholder.com/400x400/ff6b9d/white?text=No+Image'">
            <div class="product-info">
                <h3 class="product-title">${p.name}</h3>
                <div class="rating">${renderStars(p.rating)} <span style="color:#999; font-size:12px;">(${p.reviewCount})</span></div>
                <div class="product-price">${formatPrice(p.price)} <span class="original-price">${formatPrice(p.originalPrice)}</span></div>
                <button class="btn-add-cart" onclick="event.stopPropagation(); addToCart(${p.id})">Thêm vào giỏ</button>
            </div>
        </div>
    `).join('');
}

// ==================== NHÂN VIÊN TRANG CHỦ ====================
function renderStaffOnHome() {
    const container = document.getElementById('staffListHome');
    if(!container) return;
    let staffs = JSON.parse(localStorage.getItem('staffs')) || [];
    if(staffs.length === 0) {
        container.innerHTML = '<p>Chưa có thông tin đội ngũ.</p>';
        return;
    }
    container.innerHTML = staffs.map(s => `
        <div class="team-member">
            <img src="${s.avatar}" onerror="this.src='https://via.placeholder.com/120'">
            <h3>${s.name}</h3>
            <p>${s.role}</p>
        </div>
    `).join('');
}

// ==================== KHỞI TẠO TRANG ====================
document.addEventListener('DOMContentLoaded', function() {
    displayProducts('all');
    updateCartCount();
    initPriceSlider();
    
    const applyBtn = document.getElementById('applyFilterBtn');
    if (applyBtn) applyBtn.addEventListener('click', applyFilters);
    
    const resetBtn = document.getElementById('resetFilterBtn');
    if (resetBtn) resetBtn.addEventListener('click', resetFilters);
    
    const searchInput = document.getElementById('searchInput');
    if (searchInput) {
        searchInput.addEventListener('input', showSearchResults);
        searchInput.addEventListener('blur', hideSearchResults);
    }
    
    const searchBtn = document.getElementById('searchBtn');
    if (searchBtn) searchBtn.addEventListener('click', showSearchResults);
    
    renderStaffOnHome();
    
    // Back to top
    const backBtn = document.getElementById('backToTop');
    if (backBtn) {
        window.addEventListener('scroll', () => {
            if (window.scrollY > 300) backBtn.classList.add('show');
            else backBtn.classList.remove('show');
        });
        backBtn.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));
    }
        // Hiển thị chi tiết sản phẩm nếu đang ở trang product-detail.html
    if (window.location.pathname.includes('product-detail.html')) {
        renderProductDetail();
    }
});
// ==================== HIỂN THỊ CHI TIẾT SẢN PHẨM ====================
function renderProductDetail() {
    let p = JSON.parse(localStorage.getItem('currentProduct'));
    let allProducts = JSON.parse(localStorage.getItem('products')) || products;
    
    if (!p) {
        const urlParams = new URLSearchParams(window.location.search);
        const id = urlParams.get('id');
        if (id) p = allProducts.find(product => product.id == id);
    }
    
    const container = document.getElementById('product-detail');
    if (!container) return;
    
    if (!p) {
        container.innerHTML = `<div style="text-align:center; padding:50px;"><h3>Không tìm thấy sản phẩm</h3><a href="index.html">Quay lại</a></div>`;
        return;
    }
    
    // Đảm bảo các trường dữ liệu có giá trị mặc định
    p.description = p.description || 'Sản phẩm chất lượng cao, an toàn cho da.';
    p.ingredients = p.ingredients || 'Thành phần tự nhiên, lành tính.';
    p.usage = p.usage || 'Thoa đều lên da sau khi làm sạch, sử dụng 2 lần/ngày.';
    p.results = p.results || 'Cải thiện da rõ rệt sau 2-4 tuần sử dụng.';
    p.targetSkin = p.targetSkin || 'Mọi loại da, đặc biệt da ngăm.';
    
    container.innerHTML = `
        <div class="product-detail-image">
            <img src="${p.image}" onerror="this.src='https://via.placeholder.com/500x500/ff6b9d/white?text=No+Image'">
        </div>
        <div class="product-detail-info">
            <div class="product-badge">${p.badge || '✨ Sản phẩm cao cấp'}</div>
            <h1>${p.name}</h1>
            <div class="rating">${renderStars(p.rating)} <span class="rating-count">(${p.reviewCount} đánh giá)</span></div>
            <div class="product-detail-price">
                ${formatPrice(p.price)}
                <span class="original-price">${formatPrice(p.originalPrice)}</span>
                <span class="discount-badge"> Giảm ${Math.round((1 - p.price/p.originalPrice)*100)}%</span>
            </div>
            <div class="product-target-badge"><i class="fas fa-user-check"></i> Phù hợp: ${p.targetSkin}</div>
            <div class="product-description"><h3>📝 Mô tả</h3><p>${p.description}</p></div>
            <div class="product-ingredients"><h3>🌿 Thành phần</h3><p>${p.ingredients}</p></div>
            <div class="product-usage"><h3>💫 Hướng dẫn</h3><p>${p.usage}</p></div>
            <div class="product-results"><h3>⏰ Kết quả</h3><p>${p.results}</p></div>
            <button class="btn-primary btn-large" onclick="addToCart(${p.id})">
                <i class="fas fa-shopping-cart"></i> Thêm vào giỏ - ${formatPrice(p.price)}
            </button>
            <div class="shipping-info">
                <i class="fas fa-truck"></i> Miễn phí vận chuyển toàn cầu<br>
                <i class="fas fa-undo-alt"></i> Đổi trả 30 ngày
            </div>
        </div>
    `;
}
// ==================== ĐĂNG NHẬP / ĐĂNG KÝ ====================

// Đăng ký tài khoản mới
function registerUser(event) {
    event.preventDefault();
    
    let name = document.getElementById('regName')?.value;
    let email = document.getElementById('regEmail')?.value;
    let phone = document.getElementById('regPhone')?.value;
    let password = document.getElementById('regPassword')?.value;
    let confirm = document.getElementById('regConfirm')?.value;
    
    if (!name || !email || !password) {
        alert('Vui lòng điền đầy đủ họ tên, email và mật khẩu');
        return;
    }
    
    if (password !== confirm) {
        alert('Mật khẩu xác nhận không khớp');
        return;
    }
    
    if (password.length < 6) {
        alert('Mật khẩu phải có ít nhất 6 ký tự');
        return;
    }
    
    let users = JSON.parse(localStorage.getItem('users')) || [];
    
    if (users.find(u => u.email === email)) {
        alert('Email đã được đăng ký');
        return;
    }
    
    let newUser = {
        id: Date.now(),
        name: name,
        email: email,
        phone: phone || '',
        password: password,
        createdAt: new Date().toLocaleString('vi-VN')
    };
    
    users.push(newUser);
    localStorage.setItem('users', JSON.stringify(users));
    
    alert('Đăng ký thành công! Vui lòng đăng nhập.');
    
    // Chuyển sang tab đăng nhập
    document.getElementById('loginTab')?.classList.add('active');
    document.getElementById('registerTab')?.classList.remove('active');
    document.getElementById('loginForm')?.classList.add('active');
    document.getElementById('registerForm')?.classList.remove('active');
    
    // Điền sẵn email vừa đăng ký
    let loginEmail = document.getElementById('loginEmail');
    if (loginEmail) loginEmail.value = email;
}

// Đăng nhập
function loginUser(event) {
    event.preventDefault();
    
    let email = document.getElementById('loginEmail')?.value;
    let password = document.getElementById('loginPassword')?.value;
    
    if (!email || !password) {
        alert('Vui lòng nhập email và mật khẩu');
        return;
    }
    
    let users = JSON.parse(localStorage.getItem('users')) || [];
    let user = users.find(u => u.email === email && u.password === password);
    
    if (user) {
        // Lưu thông tin người dùng hiện tại
        let currentUser = {
            id: user.id,
            name: user.name,
            email: user.email,
            phone: user.phone
        };
        localStorage.setItem('currentUser', JSON.stringify(currentUser));
        
        alert('Đăng nhập thành công!');
        
        // Chuyển về trang chủ
        window.location.href = 'index.html';
    } else {
        alert('Email hoặc mật khẩu không đúng');
    }
}

// Đăng xuất
function logoutUser() {
    localStorage.removeItem('currentUser');
    alert('Đã đăng xuất');
    window.location.href = 'index.html';
}

// Kiểm tra trạng thái đăng nhập để hiển thị tên người dùng trên header
function updateUserUI() {
    let currentUser = JSON.parse(localStorage.getItem('currentUser'));
    let userNameSpan = document.getElementById('userNameDisplay');
    let logoutBtn = document.getElementById('logoutBtn');
    let loginBtn = document.getElementById('loginBtn');
    
    if (currentUser) {
        if (userNameSpan) userNameSpan.innerHTML = `<i class="fas fa-user-circle"></i> ${currentUser.name}`;
        if (logoutBtn) logoutBtn.style.display = 'block';
        if (loginBtn) loginBtn.style.display = 'none';
        
        // Cập nhật menu "Đơn hàng của tôi" nếu có
        let myOrdersLink = document.getElementById('myOrdersLink');
        if (myOrdersLink) myOrdersLink.style.display = 'block';
    } else {
        if (userNameSpan) userNameSpan.innerHTML = 'Chưa đăng nhập';
        if (logoutBtn) logoutBtn.style.display = 'none';
        if (loginBtn) loginBtn.style.display = 'block';
        
        let myOrdersLink = document.getElementById('myOrdersLink');
        if (myOrdersLink) myOrdersLink.style.display = 'none';
    }
}

// Gọi updateUserUI khi trang được tải
document.addEventListener('DOMContentLoaded', function() {
    updateUserUI();
    // ... các hàm khởi tạo khác
});