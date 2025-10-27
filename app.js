// Application State
const state = {
    currentLanguage: 'en',
    currentCurrency: 'EUR',
    currentCategory: 'all',
    cart: [],
    favorites: [],
    user: null,
    userCountry: null,
    exchangeRates: {
        EUR: 1,
        USD: 1.10,
        GBP: 0.86,
        AZN: 1.87,
        RUB: 100.50,
        TRY: 30.50,
        CNY: 7.85
    },
    countryMarkup: {
        AZ: 0.15, // Azerbaijan 15% markup
        RU: 0.12, // Russia 12% markup
        TR: 0.10, // Turkey 10% markup
        CN: 0.08, // China 8% markup
        default: 0.05 // Default 5% markup
    }
};

// Initialize the application
document.addEventListener('DOMContentLoaded', () => {
    initializeApp();
});

async function initializeApp() {
    // Load saved data from localStorage
    loadFromLocalStorage();
    
    // Detect user's country
    await detectUserCountry();
    
    // Set up event listeners
    setupEventListeners();
    
    // Apply saved language
    applyLanguage(state.currentLanguage);
    
    // Apply saved currency
    applyCurrency(state.currentCurrency);
    
    // Display products
    displayProducts();
    
    // Update UI
    updateUI();
}

// Detect user's country via geolocation API
async function detectUserCountry() {
    try {
        // Try to get country from IP geolocation
        const response = await fetch('https://ipapi.co/json/');
        const data = await response.json();
        state.userCountry = data.country_code;
        
        // Auto-select currency based on country
        const currencyMap = {
            AZ: 'AZN',
            RU: 'RUB',
            TR: 'TRY',
            CN: 'CNY',
            US: 'USD',
            GB: 'GBP'
        };
        
        if (currencyMap[state.userCountry]) {
            state.currentCurrency = currencyMap[state.userCountry];
            document.getElementById('currencySelect').value = state.currentCurrency;
        }
        
        // Auto-select language based on country
        const languageMap = {
            AZ: 'az',
            RU: 'ru',
            TR: 'tr',
            CN: 'zh',
            DE: 'de',
            FR: 'fr',
            ES: 'es',
            IT: 'it',
            SA: 'ar',
            AE: 'ar'
        };
        
        if (languageMap[state.userCountry]) {
            state.currentLanguage = languageMap[state.userCountry];
            document.getElementById('languageSelect').value = state.currentLanguage;
            applyLanguage(state.currentLanguage);
        }
    } catch (error) {
        console.log('Could not detect country, using defaults');
    }
}

// Set up all event listeners
function setupEventListeners() {
    // Language selector
    document.getElementById('languageSelect').addEventListener('change', (e) => {
        state.currentLanguage = e.target.value;
        applyLanguage(state.currentLanguage);
        saveToLocalStorage();
    });
    
    // Currency selector
    document.getElementById('currencySelect').addEventListener('change', (e) => {
        state.currentCurrency = e.target.value;
        applyCurrency(state.currentCurrency);
        displayProducts();
        updateCartDisplay();
        saveToLocalStorage();
    });
    
    // Navigation
    document.querySelectorAll('.nav-link').forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            document.querySelectorAll('.nav-link').forEach(l => l.classList.remove('active'));
            e.target.classList.add('active');
            state.currentCategory = e.target.dataset.category;
            displayProducts();
        });
    });
    
    // Search
    document.getElementById('searchInput').addEventListener('input', (e) => {
        displayProducts(e.target.value);
    });
    
    // Profile button
    document.getElementById('profileBtn').addEventListener('click', () => {
        openModal('profileModal');
    });
    
    // Favorites button
    document.getElementById('favoritesBtn').addEventListener('click', () => {
        openModal('favoritesModal');
        displayFavorites();
    });
    
    // Cart button
    document.getElementById('cartBtn').addEventListener('click', () => {
        openModal('cartModal');
        updateCartDisplay();
    });
    
    // Close buttons
    document.querySelectorAll('.close').forEach(btn => {
        btn.addEventListener('click', (e) => {
            const modalId = e.target.dataset.modal + 'Modal';
            closeModal(modalId);
        });
    });
    
    // Close modal on outside click
    window.addEventListener('click', (e) => {
        if (e.target.classList.contains('modal')) {
            e.target.style.display = 'none';
        }
    });
    
    // Login form
    document.getElementById('loginBtn').addEventListener('click', handleLogin);
    document.getElementById('showRegisterBtn').addEventListener('click', showRegisterForm);
    
    // Register form
    document.getElementById('registerBtn').addEventListener('click', handleRegister);
    document.getElementById('showLoginBtn').addEventListener('click', showLoginForm);
    
    // Logout
    document.getElementById('logoutBtn').addEventListener('click', handleLogout);
    
    // Checkout
    document.getElementById('checkoutBtn').addEventListener('click', () => {
        if (state.cart.length === 0) {
            showNotification('Your cart is empty', 'error');
            return;
        }
        closeModal('cartModal');
        openModal('checkoutModal');
        updateCheckoutTotal();
    });
    
    // Payment methods
    document.querySelectorAll('.payment-method').forEach(btn => {
        btn.addEventListener('click', (e) => {
            document.querySelectorAll('.payment-method').forEach(b => b.classList.remove('active'));
            e.currentTarget.classList.add('active');
        });
    });
    
    // Place order
    document.getElementById('placeOrderBtn').addEventListener('click', handlePlaceOrder);
}

// Apply language translations
function applyLanguage(lang) {
    const t = translations[lang] || translations.en;
    
    // Update all elements with data-i18n attribute
    document.querySelectorAll('[data-i18n]').forEach(element => {
        const key = element.getAttribute('data-i18n');
        if (t[key]) {
            element.textContent = t[key];
        }
    });
    
    // Update placeholders
    document.querySelectorAll('[data-i18n-placeholder]').forEach(element => {
        const key = element.getAttribute('data-i18n-placeholder');
        if (t[key]) {
            element.placeholder = t[key];
        }
    });
    
    // Update HTML lang attribute
    document.documentElement.lang = lang;
}

// Apply currency conversion
function applyCurrency(currency) {
    state.currentCurrency = currency;
}

// Calculate price with currency conversion and country markup
function calculatePrice(basePrice) {
    const rate = state.exchangeRates[state.currentCurrency] || 1;
    let convertedPrice = basePrice * rate;
    
    // Apply country-specific markup
    if (state.userCountry) {
        const markup = state.countryMarkup[state.userCountry] || state.countryMarkup.default;
        convertedPrice = convertedPrice * (1 + markup);
    }
    
    return convertedPrice;
}

// Format price with currency symbol
function formatPrice(price) {
    const symbols = {
        EUR: '€',
        USD: '$',
        GBP: '£',
        AZN: '₼',
        RUB: '₽',
        TRY: '₺',
        CNY: '¥'
    };
    
    const symbol = symbols[state.currentCurrency] || state.currentCurrency;
    return `${symbol}${price.toFixed(2)}`;
}

// Display products
function displayProducts(searchTerm = '') {
    const grid = document.getElementById('productsGrid');
    let filteredProducts = products;
    
    // Filter by category
    if (state.currentCategory !== 'all') {
        filteredProducts = filteredProducts.filter(p => p.category === state.currentCategory);
    }
    
    // Filter by search term
    if (searchTerm) {
        filteredProducts = filteredProducts.filter(p => 
            p.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
            p.description.toLowerCase().includes(searchTerm.toLowerCase())
        );
    }
    
    grid.innerHTML = '';
    
    filteredProducts.forEach(product => {
        const convertedPrice = calculatePrice(product.price);
        const basePrice = calculatePrice(product.price * 1.2); // Show original price with 20% discount
        const isFavorite = state.favorites.some(f => f.id === product.id);
        
        const card = document.createElement('div');
        card.className = 'product-card';
        card.innerHTML = `
            <img src="${product.image}" alt="${product.name}" class="product-image">
            <div class="product-info">
                <div class="product-category">${product.category}</div>
                <h3 class="product-name">${product.name}</h3>
                <p class="product-description">${product.description}</p>
                <div class="product-price-container">
                    <div class="product-price-original">${formatPrice(basePrice)}</div>
                    <div class="product-price">${formatPrice(convertedPrice)}</div>
                    ${state.userCountry && state.currentCurrency !== 'EUR' ? 
                        `<div class="product-price-local">~€${product.price.toFixed(2)} EUR</div>` : ''}
                </div>
                <div class="product-actions">
                    <button class="add-to-cart" data-id="${product.id}">
                        <i class="fas fa-shopping-cart"></i> ${translations[state.currentLanguage].addToCart}
                    </button>
                    <button class="add-to-favorites ${isFavorite ? 'active' : ''}" data-id="${product.id}">
                        <i class="fas fa-heart"></i>
                    </button>
                </div>
            </div>
        `;
        
        // Click on card to view details
        card.addEventListener('click', (e) => {
            if (!e.target.closest('button')) {
                showProductDetail(product);
            }
        });
        
        // Add to cart button
        card.querySelector('.add-to-cart').addEventListener('click', (e) => {
            e.stopPropagation();
            addToCart(product);
        });
        
        // Add to favorites button
        card.querySelector('.add-to-favorites').addEventListener('click', (e) => {
            e.stopPropagation();
            toggleFavorite(product);
        });
        
        grid.appendChild(card);
    });
}

// Show product detail modal
function showProductDetail(product) {
    const modal = document.getElementById('productModal');
    const detail = document.getElementById('productDetail');
    const convertedPrice = calculatePrice(product.price);
    
    detail.innerHTML = `
        <div class="product-detail-content">
            <div>
                <img src="${product.image}" alt="${product.name}" class="product-detail-image">
            </div>
            <div class="product-detail-info">
                <div class="product-detail-category">${product.category}</div>
                <h2>${product.name}</h2>
                <p class="product-detail-description">${product.description}</p>
                <div class="product-detail-price">${formatPrice(convertedPrice)}</div>
                ${state.userCountry && state.currentCurrency !== 'EUR' ? 
                    `<div class="product-price-local">Original: €${product.price.toFixed(2)} EUR</div>` : ''}
                <div class="product-sizes">
                    <h4>${translations[state.currentLanguage].size}:</h4>
                    <div class="size-options">
                        ${product.sizes.map(size => `
                            <button class="size-option" data-size="${size}">${size}</button>
                        `).join('')}
                    </div>
                </div>
                <div class="product-actions">
                    <button class="btn btn-primary" onclick="addToCartFromDetail(${product.id})">
                        <i class="fas fa-shopping-cart"></i> ${translations[state.currentLanguage].addToCart}
                    </button>
                </div>
            </div>
        </div>
    `;
    
    // Size selection
    detail.querySelectorAll('.size-option').forEach(btn => {
        btn.addEventListener('click', () => {
            detail.querySelectorAll('.size-option').forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
        });
    });
    
    openModal('productModal');
}

// Add to cart from detail view
window.addToCartFromDetail = function(productId) {
    const product = products.find(p => p.id === productId);
    const selectedSize = document.querySelector('.size-option.active');
    
    if (selectedSize) {
        const size = selectedSize.dataset.size;
        addToCart(product, size);
        closeModal('productModal');
    } else {
        showNotification(translations[state.currentLanguage].selectSize || 'Please select a size', 'error');
    }
};

// Add to cart
function addToCart(product, size = null) {
    const existingItem = state.cart.find(item => item.id === product.id && item.size === size);
    
    if (existingItem) {
        existingItem.quantity++;
    } else {
        state.cart.push({
            ...product,
            size: size,
            quantity: 1
        });
    }
    
    updateUI();
    saveToLocalStorage();
    showNotification(translations[state.currentLanguage].addedToCart);
}

// Toggle favorite
function toggleFavorite(product) {
    const index = state.favorites.findIndex(f => f.id === product.id);
    
    if (index > -1) {
        state.favorites.splice(index, 1);
        showNotification(translations[state.currentLanguage].removedFromFavorites);
    } else {
        state.favorites.push(product);
        showNotification(translations[state.currentLanguage].addedToFavorites);
    }
    
    updateUI();
    displayProducts();
    saveToLocalStorage();
}

// Display favorites
function displayFavorites() {
    const list = document.getElementById('favoritesList');
    
    if (state.favorites.length === 0) {
        list.innerHTML = `<div class="empty-message">${translations[state.currentLanguage].emptyFavorites}</div>`;
        return;
    }
    
    list.innerHTML = state.favorites.map(item => {
        const convertedPrice = calculatePrice(item.price);
        return `
            <div class="favorite-item">
                <img src="${item.image}" alt="${item.name}" class="favorite-item-image">
                <div class="favorite-item-details">
                    <div class="favorite-item-name">${item.name}</div>
                    <div class="favorite-item-price">${formatPrice(convertedPrice)}</div>
                </div>
                <i class="fas fa-times remove-btn" onclick="removeFavorite(${item.id})"></i>
            </div>
        `;
    }).join('');
}

// Remove from favorites
window.removeFavorite = function(productId) {
    const index = state.favorites.findIndex(f => f.id === productId);
    if (index > -1) {
        state.favorites.splice(index, 1);
        updateUI();
        displayFavorites();
        displayProducts();
        saveToLocalStorage();
    }
};

// Update cart display
function updateCartDisplay() {
    const cartItems = document.getElementById('cartItems');
    
    if (state.cart.length === 0) {
        cartItems.innerHTML = `<div class="empty-message">${translations[state.currentLanguage].emptyCart}</div>`;
        document.getElementById('cartSubtotal').textContent = formatPrice(0);
        document.getElementById('cartShipping').textContent = formatPrice(0);
        document.getElementById('cartTotal').textContent = formatPrice(0);
        return;
    }
    
    cartItems.innerHTML = state.cart.map(item => {
        const convertedPrice = calculatePrice(item.price);
        const total = convertedPrice * item.quantity;
        return `
            <div class="cart-item">
                <img src="${item.image}" alt="${item.name}" class="cart-item-image">
                <div class="cart-item-details">
                    <div class="cart-item-name">${item.name}</div>
                    ${item.size ? `<div style="color: var(--light-text); font-size: 12px;">Size: ${item.size}</div>` : ''}
                    <div class="cart-item-price">${formatPrice(convertedPrice)}</div>
                    <div class="cart-item-quantity">
                        <button class="quantity-btn" onclick="updateQuantity(${item.id}, '${item.size}', -1)">-</button>
                        <span>${item.quantity}</span>
                        <button class="quantity-btn" onclick="updateQuantity(${item.id}, '${item.size}', 1)">+</button>
                    </div>
                </div>
                <div style="display: flex; flex-direction: column; justify-content: space-between; align-items: flex-end;">
                    <i class="fas fa-times remove-btn" onclick="removeFromCart(${item.id}, '${item.size}')"></i>
                    <div style="font-weight: bold; color: var(--secondary-color);">${formatPrice(total)}</div>
                </div>
            </div>
        `;
    }).join('');
    
    const subtotal = state.cart.reduce((sum, item) => sum + calculatePrice(item.price) * item.quantity, 0);
    const shipping = subtotal > 100 ? 0 : 9.99;
    const total = subtotal + shipping;
    
    document.getElementById('cartSubtotal').textContent = formatPrice(subtotal);
    document.getElementById('cartShipping').textContent = formatPrice(shipping);
    document.getElementById('cartTotal').textContent = formatPrice(total);
}

// Update quantity
window.updateQuantity = function(productId, size, change) {
    const item = state.cart.find(i => i.id === productId && i.size === size);
    if (item) {
        item.quantity += change;
        if (item.quantity <= 0) {
            removeFromCart(productId, size);
        } else {
            updateCartDisplay();
            updateUI();
            saveToLocalStorage();
        }
    }
};

// Remove from cart
window.removeFromCart = function(productId, size) {
    const index = state.cart.findIndex(i => i.id === productId && i.size === size);
    if (index > -1) {
        state.cart.splice(index, 1);
        updateCartDisplay();
        updateUI();
        saveToLocalStorage();
    }
};

// Update checkout total
function updateCheckoutTotal() {
    const subtotal = state.cart.reduce((sum, item) => sum + calculatePrice(item.price) * item.quantity, 0);
    const shipping = subtotal > 100 ? 0 : 9.99;
    const total = subtotal + shipping;
    document.getElementById('checkoutTotal').textContent = formatPrice(total);
}

// Handle login
function handleLogin() {
    const email = document.getElementById('loginEmail').value;
    const password = document.getElementById('loginPassword').value;
    
    if (!email || !password) {
        showNotification(translations[state.currentLanguage].fillAllFields, 'error');
        return;
    }
    
    // Simulate login
    state.user = {
        name: email.split('@')[0],
        email: email,
        orders: 0
    };
    
    showProfileInfo();
    saveToLocalStorage();
    showNotification(translations[state.currentLanguage].loginSuccess);
}

// Handle register
function handleRegister() {
    const name = document.getElementById('registerName').value;
    const email = document.getElementById('registerEmail').value;
    const password = document.getElementById('registerPassword').value;
    
    if (!name || !email || !password) {
        showNotification(translations[state.currentLanguage].fillAllFields, 'error');
        return;
    }
    
    // Simulate registration
    state.user = {
        name: name,
        email: email,
        orders: 0
    };
    
    showProfileInfo();
    saveToLocalStorage();
    showNotification(translations[state.currentLanguage].registerSuccess);
}

// Handle logout
function handleLogout() {
    state.user = null;
    showLoginForm();
    saveToLocalStorage();
}

// Show login form
function showLoginForm() {
    document.getElementById('loginForm').style.display = 'block';
    document.getElementById('registerForm').style.display = 'none';
    document.getElementById('profileInfo').style.display = 'none';
}

// Show register form
function showRegisterForm() {
    document.getElementById('loginForm').style.display = 'none';
    document.getElementById('registerForm').style.display = 'block';
    document.getElementById('profileInfo').style.display = 'none';
}

// Show profile info
function showProfileInfo() {
    document.getElementById('loginForm').style.display = 'none';
    document.getElementById('registerForm').style.display = 'none';
    document.getElementById('profileInfo').style.display = 'block';
    
    document.getElementById('userName').textContent = state.user.name;
    document.getElementById('userEmail').textContent = state.user.email;
    document.getElementById('userOrders').textContent = state.user.orders;
    document.getElementById('userFavorites').textContent = state.favorites.length;
}

// Handle place order
function handlePlaceOrder() {
    const name = document.getElementById('checkoutName').value;
    const address = document.getElementById('checkoutAddress').value;
    const city = document.getElementById('checkoutCity').value;
    const country = document.getElementById('checkoutCountry').value;
    const zip = document.getElementById('checkoutZip').value;
    const selectedPayment = document.querySelector('.payment-method.active');
    
    if (!name || !address || !city || !country || !zip) {
        showNotification(translations[state.currentLanguage].fillAllFields, 'error');
        return;
    }
    
    if (!selectedPayment) {
        showNotification(translations[state.currentLanguage].selectPaymentMethod, 'error');
        return;
    }
    
    // Simulate order placement
    if (state.user) {
        state.user.orders++;
    }
    
    state.cart = [];
    updateUI();
    saveToLocalStorage();
    
    closeModal('checkoutModal');
    showNotification(translations[state.currentLanguage].orderSuccess);
}

// Update UI
function updateUI() {
    document.getElementById('cartBadge').textContent = state.cart.reduce((sum, item) => sum + item.quantity, 0);
    document.getElementById('favoritesBadge').textContent = state.favorites.length;
    
    if (state.user) {
        showProfileInfo();
    }
}

// Modal functions
function openModal(modalId) {
    document.getElementById(modalId).style.display = 'block';
}

function closeModal(modalId) {
    document.getElementById(modalId).style.display = 'none';
}

// Show notification
function showNotification(message, type = 'success') {
    const notification = document.getElementById('notification');
    notification.textContent = message;
    notification.className = `notification ${type}`;
    notification.style.display = 'block';
    
    setTimeout(() => {
        notification.style.display = 'none';
    }, 3000);
}

// Local storage functions
function saveToLocalStorage() {
    localStorage.setItem('euroShopState', JSON.stringify({
        currentLanguage: state.currentLanguage,
        currentCurrency: state.currentCurrency,
        cart: state.cart,
        favorites: state.favorites,
        user: state.user
    }));
}

function loadFromLocalStorage() {
    const saved = localStorage.getItem('euroShopState');
    if (saved) {
        const data = JSON.parse(saved);
        state.currentLanguage = data.currentLanguage || 'en';
        state.currentCurrency = data.currentCurrency || 'EUR';
        state.cart = data.cart || [];
        state.favorites = data.favorites || [];
        state.user = data.user || null;
        
        // Update selectors
        document.getElementById('languageSelect').value = state.currentLanguage;
        document.getElementById('currencySelect').value = state.currentCurrency;
    }
}
