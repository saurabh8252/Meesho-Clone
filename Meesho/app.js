// Sample Product Data
const products = [
    {
        id: 1,
        name: "Women Floral Printed Dress",
        price: 499,
        originalPrice: 1299,
        category: "Women Ethnic",
        emoji: "👗"
    },
    {
        id: 2,
        name: "Men Casual T-Shirt",
        price: 299,
        originalPrice: 799,
        category: "Men",
        emoji: "👕"
    },
    {
        id: 3,
        name: "Kids Summer Set",
        price: 399,
        originalPrice: 999,
        category: "Kids",
        emoji: "👶"
    },
    {
        id: 4,
        name: "Women Handbag",
        price: 599,
        originalPrice: 1499,
        category: "Bags & Footwear",
        emoji: "👜"
    },
    {
        id: 5,
        name: "Earrings Set",
        price: 199,
        originalPrice: 499,
        category: "Jewellery & Accessories",
        emoji: "💎"
    },
    {
        id: 6,
        name: "Kitchen Set",
        price: 899,
        originalPrice: 1999,
        category: "Home & Kitchen",
        emoji: "🍳"
    },
    {
        id: 7,
        name: "Smart Watch",
        price: 1299,
        originalPrice: 2999,
        category: "Electronics",
        emoji: "⌚"
    },
    {
        id: 8,
        name: "Beauty Kit",
        price: 349,
        originalPrice: 899,
        category: "Beauty & Health",
        emoji: "💄"
    }
];

// Cart System
let cart = [];
let cartCount = 0;
let cartTotal = 0;

// DOM Elements
const productContainer = document.getElementById('productContainer');
const loadMoreBtn = document.getElementById('loadMore');
const cartSidebar = document.getElementById('cartSidebar');
const closeCartBtn = document.getElementById('closeCart');
const cartItemsEl = document.getElementById('cartItems');
const cartTotalEl = document.getElementById('cartTotal');
const cartCountEl = document.querySelector('.cart-count');

// Initialize
document.addEventListener('DOMContentLoaded', function() {
    displayProducts();
    setupEventListeners();
    updateCartDisplay();
});

// Display Products
function displayProducts() {
    productContainer.innerHTML = '';
    
    products.forEach(product => {
        const productCard = document.createElement('div');
        productCard.className = 'product-card';
        productCard.innerHTML = `
            <div class="product-img">${product.emoji}</div>
            <div class="product-info">
                <h3 class="product-title">${product.name}</h3>
                <p class="product-price">₹${product.price} <span>₹${product.originalPrice}</span></p>
                <button class="add-to-cart" data-id="${product.id}">Add to Cart</button>
            </div>
        `;
        productContainer.appendChild(productCard);
    });
}

// Setup Event Listeners
function setupEventListeners() {
    // Load More Button
    loadMoreBtn.addEventListener('click', function() {
        // In a real app, this would load more products from an API
        const newProducts = [...products].map(p => ({
            ...p,
            id: p.id + products.length
        }));
        products.push(...newProducts);
        displayProducts();
        loadMoreBtn.textContent = 'No More Products';
        loadMoreBtn.disabled = true;
    });

    // Add to Cart Buttons
    document.addEventListener('click', function(e) {
        if (e.target.classList.contains('add-to-cart')) {
            const productId = parseInt(e.target.getAttribute('data-id'));
            addToCart(productId);
        }
        
        // Remove item from cart
        if (e.target.classList.contains('remove-item')) {
            const productId = parseInt(e.target.getAttribute('data-id'));
            removeFromCart(productId);
        }
        
        // Open cart when cart icon is clicked
        if (e.target.closest('.nav-right a:nth-child(3)')) {
            e.preventDefault();
            cartSidebar.classList.add('active');
        }
    });

    // Close Cart
    closeCartBtn.addEventListener('click', function() {
        cartSidebar.classList.remove('active');
    });

    // Category Filtering
    document.querySelectorAll('.category').forEach(category => {
        category.addEventListener('click', function(e) {
            e.preventDefault();
            document.querySelectorAll('.category').forEach(c => c.classList.remove('active'));
            this.classList.add('active');
            filterProducts(this.textContent);
        });
    });

    // Hero Slider
    let currentSlide = 0;
    const slides = document.querySelectorAll('.slide');
    const dots = document.querySelectorAll('.dot');

    function showSlide(n) {
        slides.forEach(slide => slide.classList.remove('active'));
        dots.forEach(dot => dot.classList.remove('active'));
        
        currentSlide = (n + slides.length) % slides.length;
        slides[currentSlide].classList.add('active');
        dots[currentSlide].classList.add('active');
    }

    dots.forEach((dot, index) => {
        dot.addEventListener('click', () => showSlide(index));
    });

    // Auto slide change
    setInterval(() => showSlide(currentSlide + 1), 5000);
}

// Add to Cart Function
function addToCart(productId) {
    const product = products.find(p => p.id === productId);
    const existingItem = cart.find(item => item.id === productId);
    
    if (existingItem) {
        existingItem.quantity++;
    } else {
        cart.push({
            ...product,
            quantity: 1
        });
    }
    
    cartCount++;
    cartTotal += product.price;
    
    updateCartDisplay();
    showNotification(`${product.name} added to cart!`);
}

// Remove from Cart Function
function removeFromCart(productId) {
    const itemIndex = cart.findIndex(item => item.id === productId);
    
    if (itemIndex > -1) {
        const item = cart[itemIndex];
        cartCount -= item.quantity;
        cartTotal -= item.price * item.quantity;
        cart.splice(itemIndex, 1);
        
        updateCartDisplay();
        showNotification(`${item.name} removed from cart!`);
    }
}

// Update Cart Display
function updateCartDisplay() {
    // Update cart count
    cartCountEl.textContent = cartCount;
    
    // Update cart items
    cartItemsEl.innerHTML = '';
    
    if (cart.length === 0) {
        cartItemsEl.innerHTML = '<p class="empty-cart">Your cart is empty</p>';
    } else {
        cart.forEach(item => {
            const cartItem = document.createElement('div');
            cartItem.className = 'cart-item';
            cartItem.innerHTML = `
                <div class="product-img">${item.emoji}</div>
                <div class="cart-item-info">
                    <h4 class="cart-item-title">${item.name}</h4>
                    <p class="cart-item-price">₹${item.price} × ${item.quantity}</p>
                </div>
                <div class="remove-item" data-id="${item.id}">
                    <i class="fas fa-trash"></i>
                </div>
            `;
            cartItemsEl.appendChild(cartItem);
        });
    }
    
    // Update total
    cartTotalEl.textContent = cartTotal;
}

// Filter Products
function filterProducts(category) {
    const filteredProducts = category === 'All' 
        ? products 
        : products.filter(p => p.category === category);
    
    productContainer.innerHTML = '';
    filteredProducts.forEach(product => {
        const productCard = document.createElement('div');
        productCard.className = 'product-card';
        productCard.innerHTML = `
            <div class="product-img">${product.emoji}</div>
            <div class="product-info">
                <h3 class="product-title">${product.name}</h3>
                <p class="product-price">₹${product.price} <span>₹${product.originalPrice}</span></p>
                <button class="add-to-cart" data-id="${product.id}">Add to Cart</button>
            </div>
        `;
        productContainer.appendChild(productCard);
    });
}

// Notification System
function showNotification(message) {
    const notification = document.createElement('div');
    notification.className = 'notification';
    notification.textContent = message;
    notification.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        background: #4CAF50;
        color: white;
        padding: 15px 25px;
        border-radius: 5px;
        z-index: 1002;
        animation: slideIn 0.3s;
    `;
    
    document.body.appendChild(notification);
    
    setTimeout(() => {
        notification.style.animation = 'slideOut 0.3s';
        setTimeout(() => notification.remove(), 300);
    }, 3000);
}

// Add notification animation styles
const style = document.createElement('style');
style.textContent = `
    @keyframes slideIn {
        from { transform: translateX(100%); opacity: 0; }
        to { transform: translateX(0); opacity: 1; }
    }
    @keyframes slideOut {
        from { transform: translateX(0); opacity: 1; }
        to { transform: translateX(100%); opacity: 0; }
    }
`;
document.head.appendChild(style);