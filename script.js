// ===========================
// NAVIGATION HAMBURGER MENU
// ===========================
const hamburger = document.getElementById('hamburger');
const navLinks = document.getElementById('navLinks');

hamburger.addEventListener('click', () => {
    hamburger.classList.toggle('active');
    navLinks.classList.toggle('active');
});

// Close menu when a link is clicked
navLinks.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => {
        hamburger.classList.remove('active');
        navLinks.classList.remove('active');
    });
});

// ===========================
// CART MANAGEMENT
// ===========================
const cart = [];
const WHATSAPP_PHONE = '919876543210'; // Replace with your WhatsApp number (country code + number)

// Get DOM elements
const cartBtn = document.getElementById('cartBtn');
const cartModal = document.getElementById('cartModal');
const closeCartBtn = document.getElementById('closeCart');
const cartCount = document.getElementById('cartCount');
const cartItemsContainer = document.getElementById('cartItems');
const totalPriceElement = document.getElementById('totalPrice');
const whatsappBtn = document.getElementById('whatsappBtn');

// Open cart modal
cartBtn.addEventListener('click', () => {
    cartModal.classList.add('open');
});

// Close cart modal
closeCartBtn.addEventListener('click', () => {
    cartModal.classList.remove('open');
});

// Close modal when clicking outside
window.addEventListener('click', (e) => {
    if (e.target === cartModal) {
        cartModal.classList.remove('open');
    }
});

// Add to cart functionality
document.querySelectorAll('[data-product]').forEach(btn => {
    btn.addEventListener('click', (e) => {
        const productName = e.target.dataset.product;
        const productPrice = parseInt(e.target.dataset.price);
        addToCart(productName, productPrice);
    });
});

// Add item to cart
function addToCart(productName, productPrice) {
    const existingItem = cart.find(item => item.name === productName);

    if (existingItem) {
        existingItem.quantity += 1;
    } else {
        cart.push({
            name: productName,
            price: productPrice,
            quantity: 1
        });
    }

    updateCart();
    showNotification(`${productName} added to cart!`);
}

// Update cart display
function updateCart() {
    updateCartCount();
    updateCartItems();
    updateTotal();
}

// Update cart count badge
function updateCartCount() {
    const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
    cartCount.textContent = totalItems;
}

// Update cart items display
function updateCartItems() {
    if (cart.length === 0) {
        cartItemsContainer.innerHTML = '<p class="empty-cart">Your cart is empty</p>';
        whatsappBtn.style.display = 'none';
        return;
    }

    whatsappBtn.style.display = 'block';
    cartItemsContainer.innerHTML = cart.map((item, index) => `
        <div class="cart-item">
            <div class="cart-item-info">
                <div class="cart-item-name">${item.name}</div>
                <div class="cart-item-price">₹${item.price * item.quantity}</div>
            </div>
            <div class="cart-item-controls">
                <button class="quantity-btn" onclick="decreaseQuantity(${index})">−</button>
                <div class="quantity-display">${item.quantity}</div>
                <button class="quantity-btn" onclick="increaseQuantity(${index})">+</button>
                <button class="remove-btn" onclick="removeFromCart(${index})">Remove</button>
            </div>
        </div>
    `).join('');
}

// Increase quantity
function increaseQuantity(index) {
    cart[index].quantity += 1;
    updateCart();
}

// Decrease quantity
function decreaseQuantity(index) {
    if (cart[index].quantity > 1) {
        cart[index].quantity -= 1;
    } else {
        removeFromCart(index);
    }
    updateCart();
}

// Remove from cart
function removeFromCart(index) {
    cart.splice(index, 1);
    updateCart();
}

// Update total price
function updateTotal() {
    const total = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    totalPriceElement.textContent = `₹${total}`;
}

// ===========================
// WHATSAPP ORDER
// ===========================
whatsappBtn.addEventListener('click', () => {
    if (cart.length === 0) return;

    const orderMessage = generateOrderMessage();
    const encodedMessage = encodeURIComponent(orderMessage);
    const whatsappUrl = `https://wa.me/${WHATSAPP_PHONE}?text=${encodedMessage}`;

    window.open(whatsappUrl, '_blank');
});

// Generate WhatsApp order message
function generateOrderMessage() {
    let message = 'Hello, I want to order:\n\n';

    cart.forEach(item => {
        message += `☕ ${item.name} x${item.quantity} - ₹${item.price * item.quantity}\n`;
    });

    const total = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    message += `\nTotal: ₹${total}\n\nPlease confirm my order. Thank you!`;

    return message;
}

// ===========================
// MENU FILTERING
// ===========================
const filterBtns = document.querySelectorAll('.filter-btn');
const menuItems = document.querySelectorAll('.menu-item');

filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
        // Remove active class from all buttons
        filterBtns.forEach(b => b.classList.remove('active'));
        // Add active class to clicked button
        btn.classList.add('active');

        const filterValue = btn.dataset.filter;

        // Filter menu items
        menuItems.forEach(item => {
            if (filterValue === 'all') {
                item.classList.remove('hidden');
            } else if (item.dataset.category === filterValue) {
                item.classList.remove('hidden');
            } else {
                item.classList.add('hidden');
            }
        });
    });
});

// ===========================
// SMOOTH SCROLLING & INTERACTIONS
// ===========================
const orderNowBtn = document.getElementById('orderNowBtn');
const viewMenuBtn = document.getElementById('viewMenuBtn');

orderNowBtn.addEventListener('click', () => {
    cartModal.classList.add('open');
});

viewMenuBtn.addEventListener('click', () => {
    document.getElementById('menu').scrollIntoView({ behavior: 'smooth' });
});

// ===========================
// NOTIFICATIONS
// ===========================
function showNotification(message) {
    const notification = document.createElement('div');
    notification.style.cssText = `
        position: fixed;
        top: 80px;
        right: 20px;
        background-color: #8B4513;
        color: white;
        padding: 15px 25px;
        border-radius: 8px;
        font-weight: 600;
        z-index: 300;
        animation: slideInRight 0.3s ease;
        box-shadow: 0 5px 15px rgba(139, 69, 19, 0.3);
    `;
    notification.textContent = message;

    document.body.appendChild(notification);

    setTimeout(() => {
        notification.style.animation = 'slideOutRight 0.3s ease';
        setTimeout(() => notification.remove(), 300);
    }, 2500);
}

// Add animation styles dynamically
const style = document.createElement('style');
style.textContent = `
    @keyframes slideInRight {
        from {
            transform: translateX(400px);
            opacity: 0;
        }
        to {
            transform: translateX(0);
            opacity: 1;
        }
    }

    @keyframes slideOutRight {
        from {
            transform: translateX(0);
            opacity: 1;
        }
        to {
            transform: translateX(400px);
            opacity: 0;
        }
    }
`;
document.head.appendChild(style);

// ===========================
// PAGE LOAD
// ===========================
document.addEventListener('DOMContentLoaded', () => {
    console.log('BrewMasters Coffee Shop loaded successfully!');
});
