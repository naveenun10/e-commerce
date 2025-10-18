// Initialize cart and wishlist
let cart = JSON.parse(localStorage.getItem('cart')) || [];
let wishlist = JSON.parse(localStorage.getItem('wishlist')) || [];
let sortOrder = 'asc';

// Update cart count
function updateCartCount() {
    const count = cart.reduce((total, item) => total + item.quantity, 0);
    const el = document.querySelector('.cart-count');
    if (el) el.textContent = count;
}

// Initialize cart count
updateCartCount();

// Add to cart buttons
document.querySelectorAll('.add-to-cart').forEach(button => {
    button.addEventListener('click', e => {
        // Support both product cards and quick view buttons
        const card = e.target.closest('.product-card');
        const dataSource = card || e.target; // quick-view button carries data- attrs
        const product = {
            id: dataSource.dataset.id,
            name: dataSource.dataset.name,
            price: parseFloat(dataSource.dataset.price),
            quantity: 1
        };
        const existing = cart.find(item => item.id === product.id);
        if (existing) existing.quantity++;
        else cart.push(product);
        localStorage.setItem('cart', JSON.stringify(cart));
        updateCartCount();
        
        // Show success animation
        const button = e.target;
        const originalText = button.textContent;
        button.textContent = 'Added!';
        button.style.background = 'linear-gradient(45deg, #28a745, #20c997)';
        setTimeout(() => {
            button.textContent = originalText;
            button.style.background = 'linear-gradient(45deg, #667eea, #764ba2)';
        }, 1000);

        // Show toast
        showToast(`${product.name} added to cart`);
    });
});

// Display cart items
function displayCart() {
    const container = document.querySelector('.cart-items');
    if (!container) return;
    container.innerHTML = '';
    let total = 0;
    cart.forEach(item => {
        total += item.price * item.quantity;
        const div = document.createElement('div');
        div.classList.add('cart-item');
        const imageUrls = {
            '1': 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=200&h=200&fit=crop',
            '2': 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=200&h=200&fit=crop',
            '3': 'https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=200&h=200&fit=crop',
            '4': 'https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=200&h=200&fit=crop',
            '5': 'https://images.unsplash.com/photo-1502920917128-1aa500764cbd?w=200&h=200&fit=crop',
            '6': 'https://images.unsplash.com/photo-1606813907291-d86efa9b94db?w=200&h=200&fit=crop',
            '7': 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=200&h=200&fit=crop',
            '8': 'https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=200&h=200&fit=crop',
            '9': 'https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?w=200&h=200&fit=crop',
            '10': 'https://images.unsplash.com/photo-1481627834876-b7833e8f5570?w=200&h=200&fit=crop',
            '11': 'https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?w=200&h=200&fit=crop',
            '12': 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=200&h=200&fit=crop',
            '13': 'https://images.unsplash.com/photo-1561154464-82ee9adf2574?w=200&h=200&fit=crop',
            '14': 'https://images.unsplash.com/photo-1527864550417-7fd91fc51a46?w=200&h=200&fit=crop',
            '15': 'https://images.unsplash.com/photo-1541140532154-b024d705b90a?w=200&h=200&fit=crop',
            '16': 'https://images.unsplash.com/photo-1551028719-00167b16eac5?w=200&h=200&fit=crop',
            '17': 'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=200&h=200&fit=crop',
            '18': 'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=200&h=200&fit=crop',
            '19': 'https://images.unsplash.com/photo-1511499767150-a48a237f9cba?w=200&h=200&fit=crop',
            '20': 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=200&h=200&fit=crop',
            '21': 'https://images.unsplash.com/photo-1581578731548-c6a0c3f2f4c1?w=200&h=200&fit=crop',
            '22': 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=200&h=200&fit=crop',
            '23': 'https://images.unsplash.com/photo-1485955900006-10f4d324d411?w=200&h=200&fit=crop',
            '24': 'https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=200&h=200&fit=crop',
            '25': 'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=200&h=200&fit=crop',
            '26': 'https://images.unsplash.com/photo-1546519638-68e109498ffc?w=200&h=200&fit=crop',
            '27': 'https://images.unsplash.com/photo-1551698618-1dfe5d97d256?w=200&h=200&fit=crop',
            '28': 'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=200&h=200&fit=crop',
            '29': 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=200&h=200&fit=crop',
            '30': 'https://images.unsplash.com/photo-1481627834876-b7833e8f5570?w=200&h=200&fit=crop',
            '31': 'https://images.unsplash.com/photo-1481627834876-b7833e8f5570?w=200&h=200&fit=crop'
        };
        
        div.innerHTML = `
            <img src="${imageUrls[item.id] || 'https://via.placeholder.com/200x200?text=Product'}" alt="${item.name}">
            <div>
                <h3>${item.name}</h3>
                <p>Price: $${item.price}</p>
                <p>Qty: 
                    <button class="decrease" data-id="${item.id}">-</button>
                    ${item.quantity}
                    <button class="increase" data-id="${item.id}">+</button>
                </p>
                <button class="remove" data-id="${item.id}">Remove</button>
            </div>
        `;
        container.appendChild(div);
    });
    document.querySelector('.total').textContent = `Total: $${total.toFixed(2)}`;
    updateCartCount();

    // Increase/Decrease/Remove
    document.querySelectorAll('.increase').forEach(btn => btn.addEventListener('click', () => {
        cart.find(i => i.id === btn.dataset.id).quantity++;
        localStorage.setItem('cart', JSON.stringify(cart));
        displayCart();
    }));
    document.querySelectorAll('.decrease').forEach(btn => btn.addEventListener('click', () => {
        const item = cart.find(i => i.id === btn.dataset.id);
        if (item.quantity>1) item.quantity--;
        localStorage.setItem('cart', JSON.stringify(cart));
        displayCart();
    }));
    document.querySelectorAll('.remove').forEach(btn => btn.addEventListener('click', () => {
        cart = cart.filter(i => i.id !== btn.dataset.id);
        localStorage.setItem('cart', JSON.stringify(cart));
        displayCart();
    }));
}

// Display checkout
function displayCheckout() {
    const ul = document.querySelector('.checkout-items');
    if (!ul) return;
    ul.innerHTML = '';
    
    let subtotal = 0;
    cart.forEach(i => {
        subtotal += i.price * i.quantity;
        const li = document.createElement('li');
        li.innerHTML = `
            <div class="checkout-item">
                <span class="item-name">${i.name}</span>
                <span class="item-quantity">Qty: ${i.quantity}</span>
                <span class="item-price">$${(i.price * i.quantity).toFixed(2)}</span>
            </div>
        `;
        ul.appendChild(li);
    });
    
    // Calculate totals
    const shipping = 9.99;
    const tax = subtotal * 0.08; // 8% tax
    const total = subtotal + shipping + tax;
    
    // Update order summary
    document.getElementById('subtotal').textContent = `$${subtotal.toFixed(2)}`;
    document.getElementById('shipping').textContent = `$${shipping.toFixed(2)}`;
    document.getElementById('tax').textContent = `$${tax.toFixed(2)}`;
    document.getElementById('total').textContent = `$${total.toFixed(2)}`;
    
    // Generate order reference
    const orderRef = Math.floor(Math.random() * 100000) + 10000;
    document.getElementById('orderRef').textContent = orderRef;
}

// Payment method selection
function initPaymentMethods() {
    const paymentOptions = document.querySelectorAll('.payment-option');
    const paymentDetails = document.querySelectorAll('.payment-details');
    
    paymentOptions.forEach(option => {
        option.addEventListener('click', () => {
            // Remove active class from all options
            paymentOptions.forEach(opt => opt.classList.remove('active'));
            // Add active class to clicked option
            option.classList.add('active');
            
            // Hide all payment details
            paymentDetails.forEach(detail => detail.style.display = 'none');
            
            // Show selected payment details
            const method = option.dataset.method;
            const selectedDetail = document.getElementById(method + 'Details');
            if (selectedDetail) {
                selectedDetail.style.display = 'block';
            }
        });
    });
}

// Form validation
function validateForm() {
    const form = document.getElementById('checkoutForm');
    const terms = document.getElementById('terms');
    const selectedPayment = document.querySelector('input[name="payment"]:checked').value;
    
    // Check if terms are accepted
    if (!terms.checked) {
        alert('Please accept the Terms & Conditions to continue.');
        return false;
    }
    
    // Validate billing information
    const requiredFields = ['firstName', 'lastName', 'email', 'phone', 'address', 'city', 'state', 'zip', 'country'];
    for (let field of requiredFields) {
        const input = document.getElementById(field);
        if (!input.value.trim()) {
            alert(`Please fill in the ${field.replace(/([A-Z])/g, ' $1').toLowerCase()}.`);
            input.focus();
            return false;
        }
    }
    
    // Validate email format
    const email = document.getElementById('email').value;
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
        alert('Please enter a valid email address.');
        document.getElementById('email').focus();
        return false;
    }
    
    // Validate credit card if selected
    if (selectedPayment === 'card') {
        const cardNumber = document.getElementById('cardNumber').value.replace(/\s/g, '');
        const expiryDate = document.getElementById('expiryDate').value;
        const cvv = document.getElementById('cvv').value;
        const cardName = document.getElementById('cardName').value;
        
        if (!cardNumber || cardNumber.length < 16) {
            alert('Please enter a valid card number.');
            document.getElementById('cardNumber').focus();
            return false;
        }
        
        if (!expiryDate || !/^\d{2}\/\d{2}$/.test(expiryDate)) {
            alert('Please enter a valid expiry date (MM/YY).');
            document.getElementById('expiryDate').focus();
            return false;
        }
        
        if (!cvv || cvv.length < 3) {
            alert('Please enter a valid CVV.');
            document.getElementById('cvv').focus();
            return false;
        }
        
        if (!cardName.trim()) {
            alert('Please enter the name on card.');
            document.getElementById('cardName').focus();
            return false;
        }
    }
    
    return true;
}

// Card number formatting
function formatCardNumber(input) {
    let value = input.value.replace(/\s/g, '');
    let formattedValue = value.replace(/(.{4})/g, '$1 ').trim();
    input.value = formattedValue;
}

// Expiry date formatting
function formatExpiryDate(input) {
    let value = input.value.replace(/\D/g, '');
    if (value.length >= 2) {
        value = value.substring(0, 2) + '/' + value.substring(2, 4);
    }
    input.value = value;
}

// CVV formatting
function formatCVV(input) {
    input.value = input.value.replace(/\D/g, '');
}

// Process payment
function processPayment() {
    const selectedPayment = document.querySelector('input[name="payment"]:checked').value;
    const orderRef = document.getElementById('orderRef').textContent;
    
    // Simulate payment processing
    return new Promise((resolve) => {
        setTimeout(() => {
            // Simulate different payment methods
            switch(selectedPayment) {
                case 'card':
                    console.log('Processing credit card payment...');
                    break;
                case 'paypal':
                    console.log('Redirecting to PayPal...');
                    break;
                case 'apple':
                    console.log('Processing Apple Pay...');
                    break;
                case 'google':
                    console.log('Processing Google Pay...');
                    break;
                case 'bank':
                    console.log('Processing bank transfer...');
                    break;
            }
            resolve(true);
        }, 2000);
    });
}

// Place order
async function placeOrder() {
    if (!validateForm()) return;
    
    const placeOrderBtn = document.getElementById('placeOrderBtn');
    const btnText = placeOrderBtn.querySelector('.btn-text');
    const btnLoading = placeOrderBtn.querySelector('.btn-loading');
    
    // Show loading state
    placeOrderBtn.classList.add('loading');
    placeOrderBtn.disabled = true;
    btnText.style.display = 'none';
    btnLoading.style.display = 'inline';
    
    try {
        // Process payment
        await processPayment();
        
        // Show success message
        alert('Order placed successfully! Your order will be processed shortly.');
        
        // Clear cart
        localStorage.removeItem('cart');
        cart = [];
        
        // Redirect to home page
        window.location.href = 'index.html';
        
    } catch (error) {
        alert('Payment failed. Please try again.');
        console.error('Payment error:', error);
    } finally {
        // Reset button state
        placeOrderBtn.classList.remove('loading');
        placeOrderBtn.disabled = false;
        btnText.style.display = 'inline';
        btnLoading.style.display = 'none';
    }
}

// Initialize checkout page
function initCheckout() {
    if (window.location.pathname.includes('checkout.html')) {
        displayCheckout();
        initPaymentMethods();
        
        // Add event listeners
        document.getElementById('placeOrderBtn').addEventListener('click', placeOrder);
        
        // Card number formatting
        document.getElementById('cardNumber').addEventListener('input', (e) => formatCardNumber(e.target));
        
        // Expiry date formatting
        document.getElementById('expiryDate').addEventListener('input', (e) => formatExpiryDate(e.target));
        
        // CVV formatting
        document.getElementById('cvv').addEventListener('input', (e) => formatCVV(e.target));
        
        // Phone number formatting
        document.getElementById('phone').addEventListener('input', (e) => {
            e.target.value = e.target.value.replace(/\D/g, '');
        });
        
        // ZIP code formatting
        document.getElementById('zip').addEventListener('input', (e) => {
            e.target.value = e.target.value.replace(/\D/g, '');
        });
    }
}

// Wishlist functionality
function toggleWishlist(productId) {
    const index = wishlist.indexOf(productId);
    if (index > -1) {
        wishlist.splice(index, 1);
    } else {
        wishlist.push(productId);
    }
    localStorage.setItem('wishlist', JSON.stringify(wishlist));
    updateWishlistButtons();
}

function updateWishlistButtons() {
    document.querySelectorAll('.wishlist-btn').forEach(btn => {
        const productId = btn.dataset.id;
        if (wishlist.includes(productId)) {
            btn.classList.add('active');
            btn.textContent = '♥';
        } else {
            btn.classList.remove('active');
            btn.textContent = '♡';
        }
    });
}

// Wishlist button event listeners
document.querySelectorAll('.wishlist-btn').forEach(button => {
    button.addEventListener('click', e => {
        e.stopPropagation();
        const productId = e.target.dataset.id;
        toggleWishlist(productId);
    });
});

// Quick view functionality
document.querySelectorAll('.quick-view').forEach(button => {
    button.addEventListener('click', e => {
        e.stopPropagation();
        const productId = e.target.dataset.id;
        const productCard = e.target.closest('.product-card');
        const productName = productCard.dataset.name;
        const productPrice = productCard.dataset.price;
        const productImage = productCard.querySelector('img').src;
        
        // Create quick view modal
        const modal = document.createElement('div');
        modal.className = 'quick-view-modal';
        modal.innerHTML = `
            <div class="modal-content">
                <span class="close">&times;</span>
                <img src="${productImage}" alt="${productName}">
                <h3>${productName}</h3>
                <p class="price">$${productPrice}</p>
                <button class="add-to-cart" data-id="${productId}" data-name="${productName}" data-price="${productPrice}">Add to Cart</button>
            </div>
        `;
        document.body.appendChild(modal);
        
        // Close modal functionality
        modal.querySelector('.close').addEventListener('click', () => {
            modal.remove();
        });
        modal.addEventListener('click', (e) => {
            if (e.target === modal) modal.remove();
        });

        // Attach handler for the add-to-cart inside modal
        modal.querySelector('.add-to-cart').addEventListener('click', (evt) => {
            evt.stopPropagation();
        });
    });
});

// Toast helper
function showToast(message) {
    const toast = document.createElement('div');
    toast.className = 'toast';
    toast.textContent = message;
    document.body.appendChild(toast);
    setTimeout(() => {
        toast.remove();
    }, 1500);
}

// Search functionality
document.getElementById('searchInput').addEventListener('input', function() {
    const searchTerm = this.value.toLowerCase();
    const products = document.querySelectorAll('.product-card');
    
    products.forEach(product => {
        const name = product.dataset.name.toLowerCase();
        const category = product.dataset.category.toLowerCase();
        
        if (name.includes(searchTerm) || category.includes(searchTerm)) {
            product.style.display = 'block';
            product.style.animation = 'fadeInUp 0.5s ease';
        } else {
            product.style.display = 'none';
        }
    });
    
    // Update product count
    updateProductCount();
});

// Update product count display
function updateProductCount() {
    const visibleProducts = document.querySelectorAll('.product-card[style*="block"], .product-card:not([style*="none"])');
    const totalProducts = document.querySelectorAll('.product-card').length;
    
    // Add or update product count display
    let countDisplay = document.querySelector('.product-count');
    if (!countDisplay) {
        countDisplay = document.createElement('div');
        countDisplay.className = 'product-count';
        document.querySelector('.search-filter').appendChild(countDisplay);
    }
    
    countDisplay.textContent = `Showing ${visibleProducts.length} of ${totalProducts} products`;
}

// Category filter
document.getElementById('categoryFilter').addEventListener('change', function() {
    const selectedCategory = this.value;
    const products = document.querySelectorAll('.product-card');
    
    products.forEach(product => {
        const category = product.dataset.category;
        
        if (selectedCategory === 'all' || category === selectedCategory) {
            product.style.display = 'block';
            product.style.animation = 'fadeInUp 0.5s ease';
        } else {
            product.style.display = 'none';
        }
    });
    
    // Update product count
    updateProductCount();
    
    // Show category name
    showCategoryName(selectedCategory);

    // Toggle subcategory filter visibility for Fashion
    const subFilter = document.getElementById('subcategoryFilter');
    if (selectedCategory === 'fashion') {
        subFilter.style.display = 'inline-block';
        subFilter.value = 'all';
    } else {
        subFilter.style.display = 'none';
        subFilter.value = 'all';
    }
});

// Show category name
function showCategoryName(category) {
    let categoryDisplay = document.querySelector('.category-display');
    if (!categoryDisplay) {
        categoryDisplay = document.createElement('div');
        categoryDisplay.className = 'category-display';
        document.querySelector('.search-filter').appendChild(categoryDisplay);
    }
    
    const categoryNames = {
        'all': 'All Products',
        'electronics': 'Electronic Gadgets',
        'fashion': 'Fashion & Beauty',
        'home': 'Home & Living',
        'books': 'Books',
        'sports': 'Sports Item'
    };
    
    categoryDisplay.textContent = categoryNames[category] || 'All Products';
}

// Price filter
document.getElementById('priceFilter').addEventListener('change', function() {
    const priceRange = this.value;
    const products = document.querySelectorAll('.product-card');
    
    products.forEach(product => {
        const price = parseFloat(product.dataset.price);
        let show = false;
        
        switch(priceRange) {
            case 'all':
                show = true;
                break;
            case '0-50':
                show = price < 50;
                break;
            case '50-100':
                show = price >= 50 && price <= 100;
                break;
            case '100-500':
                show = price > 100 && price <= 500;
                break;
            case '500+':
                show = price > 500;
                break;
        }
        
        if (show) {
            product.style.display = 'block';
            product.style.animation = 'fadeInUp 0.5s ease';
        } else {
            product.style.display = 'none';
        }
    });
    
    // Update product count
    updateProductCount();
});

// Subcategory filter (Fashion)
document.getElementById('subcategoryFilter').addEventListener('change', function() {
    const selectedSub = this.value;
    const products = document.querySelectorAll('.product-card');
    const categorySelected = document.getElementById('categoryFilter').value;

    products.forEach(product => {
        const isFashion = product.dataset.category === 'fashion';
        const sub = product.dataset.subcategory || 'all';

        let show = true;

        // First respect category selection
        if (!(categorySelected === 'all' || product.dataset.category === categorySelected)) {
            show = false;
        }

        // If Fashion selected and subcategory chosen, filter further
        if (show && categorySelected === 'fashion' && selectedSub !== 'all') {
            show = sub === selectedSub;
        }

        if (show) {
            product.style.display = 'block';
            product.style.animation = 'fadeInUp 0.5s ease';
        } else {
            product.style.display = 'none';
        }
    });

    updateProductCount();
});

// Sort functionality
document.getElementById('sortBtn').addEventListener('click', function() {
    const productsContainer = document.querySelector('.products');
    const products = Array.from(document.querySelectorAll('.product-card'));
    
    products.sort((a, b) => {
        const priceA = parseFloat(a.dataset.price);
        const priceB = parseFloat(b.dataset.price);
        return sortOrder === 'asc' ? priceA - priceB : priceB - priceA;
    });
    
    products.forEach(product => productsContainer.appendChild(product));
    
    sortOrder = sortOrder === 'asc' ? 'desc' : 'asc';
    this.textContent = `Sort by Price ${sortOrder === 'asc' ? '↑' : '↓'}`;
});

// Initialize wishlist buttons
updateWishlistButtons();

// Run functions on relevant pages
if(window.location.pathname.includes('cart.html')) displayCart();
if(window.location.pathname.includes('checkout.html')) initCheckout();
