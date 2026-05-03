// Đảm bảo formatPrice và renderStars có sẵn từ main.js
if (typeof formatPrice === 'undefined') {
    window.formatPrice = (p) => p.toLocaleString('vi-VN') + '₫';
}
let cart = JSON.parse(localStorage.getItem('cart')) || [];
let currentDiscount = { code: null, rate: 0 };
const discountCodes = { 
    'WELCOME10': { rate: 0.1, desc: 'Giảm 10%' }, 
    'PHUC20': { rate: 0.2, desc: 'Giảm 20%' }, 
    'SALE50': { rate: 0.5, desc: 'Giảm 50%' } 
};

function displayCart() {
    const container = document.getElementById('cart-items');
    if (!container) return;
    
    if (cart.length === 0) {
        container.innerHTML = `<div class="empty-cart"><i class="fas fa-shopping-cart"></i><p>Giỏ hàng trống</p><a href="index.html" class="btn-primary">Mua sắm ngay</a></div>`;
        updateCartTotal();
        return;
    }
    
    container.innerHTML = cart.map(item => `
        <div class="cart-item">
            <img src="${item.image}" class="cart-item-image" onerror="this.src='https://via.placeholder.com/70x70/ff6b9d/white?text=NoImg'">
            <div class="cart-item-info"><h4>${item.name}</h4><div class="cart-item-price">${formatPrice(item.price)}</div></div>
            <div class="cart-item-quantity"><button class="quantity-btn" onclick="updateQuantity(${item.id}, -1)">-</button><span>${item.quantity}</span><button class="quantity-btn" onclick="updateQuantity(${item.id}, 1)">+</button></div>
            <div class="cart-item-total">${formatPrice(item.price * item.quantity)}</div>
            <i class="fas fa-trash remove-item" onclick="removeItem(${item.id})"></i>
        </div>
    `).join('');
    updateCartTotal();
}

function updateQuantity(id, change) {
    let item = cart.find(i => i.id === id);
    if (item) {
        item.quantity += change;
        if (item.quantity <= 0) cart = cart.filter(i => i.id !== id);
        localStorage.setItem('cart', JSON.stringify(cart));
        displayCart();
        updateCartCount();
    }
}

function removeItem(id) {
    cart = cart.filter(i => i.id !== id);
    localStorage.setItem('cart', JSON.stringify(cart));
    displayCart();
    updateCartCount();
    showNotification('Đã xóa sản phẩm!');
}

function updateCartTotal() {
    let subtotal = cart.reduce((s, i) => s + i.price * i.quantity, 0);
    let total = subtotal - (subtotal * currentDiscount.rate);
    document.getElementById('subtotal').textContent = formatPrice(subtotal);
    document.getElementById('total').textContent = formatPrice(total);
}

function applyDiscountCode() {
    let code = document.getElementById('discount-code').value.toUpperCase();
    let msgDiv = document.getElementById('discount-message');
    if (discountCodes[code]) {
        currentDiscount = { code: code, rate: discountCodes[code].rate };
        msgDiv.innerHTML = `<span style="color:#28a745;">✅ Áp dụng thành công! ${discountCodes[code].desc}</span>`;
        updateCartTotal();
    } else {
        msgDiv.innerHTML = `<span style="color:#dc3545;">❌ Mã giảm giá không hợp lệ!</span>`;
    }
}

function applyTagCode(code) {
    document.getElementById('discount-code').value = code;
    applyDiscountCode();
}

function saveOrderToAdmin(customerInfo, paymentMethod, totalAmount) {
    let orders = JSON.parse(localStorage.getItem('adminOrders')) || [];
    const currentUser = JSON.parse(localStorage.getItem('currentUser'));
    const orderId = '#ORD' + String(orders.length + 1).padStart(4, '0');
    const productsList = cart.map(item => `${item.name} x${item.quantity}`).join(', ');
    const newOrder = {
        id: orderId,
        customer: customerInfo.name || 'Khách hàng',
        customerEmail: currentUser?.email || customerInfo.email || '',
        customerPhone: customerInfo.phone || '',
        customerAddress: customerInfo.address || '',
        products: productsList,
        productsDetail: cart.map(item => ({ id: item.id, name: item.name, price: item.price, quantity: item.quantity, total: item.price * item.quantity })),
        total: totalAmount,
        discount: currentDiscount.rate,
        discountCode: currentDiscount.code,
        status: 'Chờ xử lý',
        paymentMethod: paymentMethod,
        date: new Date().toLocaleDateString('vi-VN'),
        time: new Date().toLocaleTimeString('vi-VN'),
        timestamp: new Date().getTime()
    };
    orders.unshift(newOrder);
    localStorage.setItem('adminOrders', JSON.stringify(orders));
    return newOrder;
}

function showPaymentMethods() {
    if (cart.length === 0) {
        showNotification('Giỏ hàng trống!');
        return;
    }
    document.getElementById('payment-modal').style.display = 'block';
}

function closeModal() {
    document.getElementById('payment-modal').style.display = 'none';
}

function selectPayment(method) {
    closeModal();
    const subtotal = cart.reduce((s, i) => s + i.price * i.quantity, 0);
    const total = subtotal - (subtotal * currentDiscount.rate);
    const methodNames = { cod: 'Thanh toán khi nhận hàng (COD)', momo: 'Thanh toán qua MoMo', viettelpay: 'ViettelPay', zalopay: 'ZaloPay' };
    
    const customerInfo = {
        name: document.getElementById('customerName')?.value || 'Khách hàng',
        phone: document.getElementById('customerPhone')?.value || '',
        address: document.getElementById('customerAddress')?.value || ''
    };
    
    const newOrder = saveOrderToAdmin(customerInfo, methodNames[method], total);
    
    let message = `✅ ĐẶT HÀNG THÀNH CÔNG!\n\n`;
    message += `📦 Mã đơn: ${newOrder.id}\n`;
    message += `👤 Khách: ${customerInfo.name}\n`;
    message += `📞 SĐT: ${customerInfo.phone || 'Chưa có'}\n`;
    message += `📍 Địa chỉ: ${customerInfo.address || 'Chưa có'}\n`;
    message += `💰 Tổng: ${formatPrice(total)}\n`;
    message += `💳 Thanh toán: ${methodNames[method]}\n\n`;
    message += `🕒 Đơn hàng đã được ghi nhận. Bạn có thể theo dõi đơn hàng tại mục "Đơn hàng của tôi".`;
    
    alert(message);
    
    cart = [];
    currentDiscount = { code: null, rate: 0 };
    localStorage.setItem('cart', JSON.stringify(cart));
    displayCart();
    updateCartCount();
    showNotification('Đặt hàng thành công! Cảm ơn bạn!');
}

function formatPrice(price) {
    return price.toLocaleString('vi-VN') + '₫';
}

function updateCartCount() {
    let c = JSON.parse(localStorage.getItem('cart')) || [];
    let count = c.reduce((s, i) => s + i.quantity, 0);
    document.querySelectorAll('.cart-count').forEach(el => el.textContent = count);
}

function showNotification(msg) {
    let div = document.createElement('div');
    div.textContent = msg;
    div.style.cssText = `position:fixed;bottom:20px;right:20px;background:#ff6b9d;color:white;padding:12px 24px;border-radius:50px;z-index:1002;animation:fadeIn 0.3s;box-shadow:0 4px 12px rgba(0,0,0,0.15);`;
    document.body.appendChild(div);
    setTimeout(() => div.remove(), 3000);
}

document.addEventListener('DOMContentLoaded', () => {
    displayCart();
    updateCartCount();
    document.querySelectorAll('.code-tag').forEach(tag => {
        tag.addEventListener('click', function() {
            applyTagCode(this.textContent);
        });
    });
});
// ==================== HIỆU ỨNG CONFETTI KHI THÊM VÀO GIỎ ====================
function createConfetti() {
    for (let i = 0; i < 30; i++) {
        const confetti = document.createElement('div');
        confetti.className = 'confetti';
        confetti.style.left = Math.random() * window.innerWidth + 'px';
        confetti.style.top = '50%';
        confetti.style.backgroundColor = `hsl(${Math.random() * 360}, 70%, 60%)`;
        confetti.style.width = Math.random() * 8 + 4 + 'px';
        confetti.style.height = Math.random() * 8 + 4 + 'px';
        confetti.style.borderRadius = Math.random() > 0.5 ? '50%' : '0';
        document.body.appendChild(confetti);
        setTimeout(() => confetti.remove(), 1000);
    }
}

// Ghi đè hàm addToCart cũ để thêm confetti
const originalAddToCart = window.addToCart;
window.addToCart = function(id) {
    originalAddToCart(id);
    createConfetti();
};