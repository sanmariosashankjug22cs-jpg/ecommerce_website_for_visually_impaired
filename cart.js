// Shopping Cart Page JavaScript
// Handles cart display, updates, and checkout

document.addEventListener('DOMContentLoaded', function () {
    displayCart();
    initCheckout();
});

function displayCart() {
    const cart = JSON.parse(localStorage.getItem('cart')) || [];
    const cartItemsContainer = document.getElementById('cart-items');
    const emptyCart = document.getElementById('empty-cart');
    const cartSummary = document.getElementById('cart-summary');

    if (cart.length === 0) {
        emptyCart.style.display = 'block';
        cartSummary.style.display = 'none';
        window.AccessShop.announce('Your shopping cart is empty');
        return;
    }

    emptyCart.style.display = 'none';
    cartSummary.style.display = 'block';

    // Clear existing items
    cartItemsContainer.innerHTML = '';

    // Display each cart item
    cart.forEach((item, index) => {
        const cartItem = createCartItemElement(item, index);
        cartItemsContainer.appendChild(cartItem);
    });

    // Update summary
    updateCartSummary();

    // Announce cart contents
    const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
    window.AccessShop.announce(`Shopping cart loaded with ${totalItems} items`);
}

function createCartItemElement(item, index) {
    const itemDiv = document.createElement('article');
    itemDiv.className = 'cart-item';
    itemDiv.setAttribute('role', 'listitem');
    itemDiv.setAttribute('aria-label', `${item.name}, quantity ${item.quantity}, price ${window.AccessShop.formatPrice(item.price * item.quantity)}`);

    itemDiv.innerHTML = `
        <div class="cart-item-info">
            <h3 class="cart-item-title">${item.name}</h3>
            <p class="cart-item-price" aria-label="Unit price: ${window.AccessShop.formatPrice(item.price)}">
                Unit Price: <strong>${window.AccessShop.formatPrice(item.price)}</strong>
            </p>
        </div>
        
        <div class="cart-item-controls">
            <div class="quantity-controls" role="group" aria-label="Quantity controls for ${item.name}">
                <button class="quantity-btn" 
                        onclick="decreaseQuantity('${item.id}')" 
                        aria-label="Decrease quantity of ${item.name}">
                    <span aria-hidden="true">−</span>
                </button>
                
                <input type="number" 
                       class="quantity-input" 
                       value="${item.quantity}" 
                       min="1" 
                       max="99"
                       aria-label="Quantity of ${item.name}"
                       onchange="updateQuantity('${item.id}', this.value)"
                       id="quantity-${item.id}">
                
                <button class="quantity-btn" 
                        onclick="increaseQuantity('${item.id}')" 
                        aria-label="Increase quantity of ${item.name}">
                    <span aria-hidden="true">+</span>
                </button>
            </div>
            
            <p class="item-total" aria-label="Item total: ${window.AccessShop.formatPrice(item.price * item.quantity)}">
                <strong>${window.AccessShop.formatPrice(item.price * item.quantity)}</strong>
            </p>
            
            <button class="btn-remove" 
                    onclick="removeItem('${item.id}')" 
                    aria-label="Remove ${item.name} from cart">
                <span aria-hidden="true">🗑️</span> Remove
            </button>
        </div>
    `;

    return itemDiv;
}

function increaseQuantity(productId) {
    const cart = JSON.parse(localStorage.getItem('cart')) || [];
    const item = cart.find(i => i.id === productId);

    if (item) {
        item.quantity += 1;
        localStorage.setItem('cart', JSON.stringify(cart));
        window.AccessShop.announce(`Increased quantity of ${item.name} to ${item.quantity}`);
        window.AccessShop.playSound('success');
        displayCart();
        window.AccessShop.updateCartCount();
    }
}

function decreaseQuantity(productId) {
    const cart = JSON.parse(localStorage.getItem('cart')) || [];
    const item = cart.find(i => i.id === productId);

    if (item) {
        if (item.quantity > 1) {
            item.quantity -= 1;
            localStorage.setItem('cart', JSON.stringify(cart));
            window.AccessShop.announce(`Decreased quantity of ${item.name} to ${item.quantity}`);
            window.AccessShop.playSound('success');
            displayCart();
            window.AccessShop.updateCartCount();
        } else {
            window.AccessShop.announce('Quantity cannot be less than 1. Use remove button to delete item.');
            window.AccessShop.playSound('error');
        }
    }
}

function updateQuantity(productId, newQuantity) {
    const quantity = parseInt(newQuantity);

    if (isNaN(quantity) || quantity < 1) {
        window.AccessShop.announce('Invalid quantity. Please enter a number greater than 0.');
        window.AccessShop.playSound('error');
        displayCart();
        return;
    }

    const cart = JSON.parse(localStorage.getItem('cart')) || [];
    const item = cart.find(i => i.id === productId);

    if (item) {
        item.quantity = quantity;
        localStorage.setItem('cart', JSON.stringify(cart));
        window.AccessShop.announce(`Updated quantity of ${item.name} to ${item.quantity}`);
        window.AccessShop.playSound('success');
        displayCart();
        window.AccessShop.updateCartCount();
    }
}

function removeItem(productId) {
    let cart = JSON.parse(localStorage.getItem('cart')) || [];
    const item = cart.find(i => i.id === productId);

    if (item) {
        cart = cart.filter(i => i.id !== productId);
        localStorage.setItem('cart', JSON.stringify(cart));
        window.AccessShop.announce(`Removed ${item.name} from cart`);
        window.AccessShop.playSound('success');
        displayCart();
        window.AccessShop.updateCartCount();
    }
}

function updateCartSummary() {
    const cart = JSON.parse(localStorage.getItem('cart')) || [];

    // Calculate subtotal
    const subtotal = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);

    // Calculate shipping (free over ₹1000)
    const shipping = subtotal >= 1000 ? 0 : 50.00;

    // Calculate tax (8%)
    const tax = subtotal * 0.08;

    // Calculate total
    const total = subtotal + shipping + tax;

    // Update UI
    document.getElementById('subtotal').textContent = window.AccessShop.formatPrice(subtotal);
    document.getElementById('shipping').textContent = shipping === 0 ? 'FREE' : window.AccessShop.formatPrice(shipping);
    document.getElementById('tax').textContent = window.AccessShop.formatPrice(tax);
    document.getElementById('total').textContent = window.AccessShop.formatPrice(total);

    // Update ARIA labels
    document.getElementById('subtotal').setAttribute('aria-label', `Subtotal: ${window.AccessShop.formatPrice(subtotal)}`);
    document.getElementById('shipping').setAttribute('aria-label', `Shipping: ${shipping === 0 ? 'Free' : window.AccessShop.formatPrice(shipping)}`);
    document.getElementById('tax').setAttribute('aria-label', `Tax: ${window.AccessShop.formatPrice(tax)}`);
    document.getElementById('total').setAttribute('aria-label', `Total: ${window.AccessShop.formatPrice(total)}`);
}

function initCheckout() {
    const checkoutBtn = document.getElementById('checkout-btn');

    if (checkoutBtn) {
        checkoutBtn.addEventListener('click', function () {
            const cart = JSON.parse(localStorage.getItem('cart')) || [];

            if (cart.length === 0) {
                window.AccessShop.announce('Your cart is empty. Please add items before checking out.');
                window.AccessShop.playSound('error');
                return;
            }

            const total = document.getElementById('total').textContent;
            window.AccessShop.announce(`Proceeding to checkout. Total amount: ${total}`);
            window.AccessShop.playSound('success');

            // In a real application, this would redirect to checkout
            setTimeout(() => {
                alert(`Thank you for shopping with AccessShop!\n\nThis is a demo. In a real application, you would be redirected to a secure checkout page.\n\nYour order total: ${total}`);
            }, 500);
        });
    }
}

// Add cart-specific styles
const style = document.createElement('style');
style.textContent = `
    #cart-container {
        max-width: 1200px;
        margin: 0 auto;
    }

    .empty-state {
        text-align: center;
        padding: var(--spacing-xl);
        background: var(--bg-secondary);
        border-radius: 16px;
        border: 3px solid var(--border-color);
    }

    .empty-icon {
        font-size: 6rem;
        margin-bottom: var(--spacing-md);
    }

    .empty-state h3 {
        font-size: var(--font-size-xlarge);
        margin-bottom: var(--spacing-sm);
        color: var(--text-primary);
    }

    .empty-state p {
        font-size: var(--font-size-large);
        color: var(--text-secondary);
        margin-bottom: var(--spacing-lg);
    }

    #cart-items {
        margin-bottom: var(--spacing-xl);
    }

    .cart-item {
        background: var(--bg-secondary);
        border: 3px solid var(--border-color);
        border-radius: 12px;
        padding: var(--spacing-lg);
        margin-bottom: var(--spacing-md);
        display: flex;
        flex-wrap: wrap;
        gap: var(--spacing-md);
        justify-content: space-between;
        align-items: center;
        transition: all var(--transition-speed);
    }

    .cart-item:hover,
    .cart-item:focus-within {
        border-color: var(--primary-color);
        box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
    }

    .cart-item-info {
        flex: 1;
        min-width: 250px;
    }

    .cart-item-title {
        font-size: var(--font-size-large);
        margin-bottom: var(--spacing-sm);
        color: var(--text-primary);
    }

    .cart-item-price {
        font-size: var(--font-size-base);
        color: var(--text-secondary);
    }

    .cart-item-controls {
        display: flex;
        flex-wrap: wrap;
        gap: var(--spacing-md);
        align-items: center;
    }

    .quantity-controls {
        display: flex;
        align-items: center;
        gap: 0.5rem;
        border: 3px solid var(--border-color);
        border-radius: 8px;
        padding: 0.25rem;
        background: var(--bg-primary);
    }

    .quantity-btn {
        background: var(--primary-color);
        color: white;
        border: none;
        width: 40px;
        height: 40px;
        border-radius: 6px;
        font-size: 1.5rem;
        font-weight: bold;
        cursor: pointer;
        transition: all var(--transition-speed);
        display: flex;
        align-items: center;
        justify-content: center;
    }

    .quantity-btn:hover,
    .quantity-btn:focus {
        background: var(--primary-hover);
        transform: scale(1.1);
    }

    .quantity-input {
        width: 60px;
        text-align: center;
        font-size: var(--font-size-base);
        font-weight: bold;
        border: none;
        background: transparent;
        color: var(--text-primary);
        font-family: var(--font-family);
    }

    .quantity-input:focus {
        outline: var(--focus-outline);
        outline-offset: 2px;
    }

    .item-total {
        font-size: var(--font-size-large);
        color: var(--primary-color);
        min-width: 100px;
        text-align: right;
    }

    .btn-remove {
        background: var(--danger-color);
        color: white;
        border: none;
        padding: var(--spacing-sm) var(--spacing-md);
        border-radius: 8px;
        font-size: var(--font-size-base);
        font-weight: bold;
        cursor: pointer;
        transition: all var(--transition-speed);
        display: flex;
        align-items: center;
        gap: 0.5rem;
        font-family: var(--font-family);
    }

    .btn-remove:hover,
    .btn-remove:focus {
        background: #c82333;
        transform: translateY(-2px);
        box-shadow: 0 4px 8px rgba(220, 53, 69, 0.4);
    }

    .cart-summary {
        background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
        color: white;
        padding: var(--spacing-xl);
        border-radius: 16px;
        box-shadow: 0 8px 24px rgba(0, 0, 0, 0.2);
        position: sticky;
        top: 140px;
    }

    .cart-summary h3 {
        font-size: var(--font-size-xlarge);
        margin-bottom: var(--spacing-lg);
        color: white;
    }

    .summary-row {
        display: flex;
        justify-content: space-between;
        padding: var(--spacing-sm) 0;
        font-size: var(--font-size-base);
        border-bottom: 1px solid rgba(255, 255, 255, 0.2);
    }

    .total-row {
        font-size: var(--font-size-large);
        border-top: 3px solid white;
        border-bottom: none;
        padding-top: var(--spacing-md);
        margin-top: var(--spacing-sm);
    }

    .cart-summary .btn {
        width: 100%;
        margin-top: var(--spacing-md);
    }

    .cart-summary .btn-secondary {
        background: rgba(255, 255, 255, 0.2);
        border-color: white;
        color: white;
    }

    .cart-summary .btn-secondary:hover,
    .cart-summary .btn-secondary:focus {
        background: rgba(255, 255, 255, 0.3);
    }

    @media (max-width: 768px) {
        .cart-item {
            flex-direction: column;
            align-items: stretch;
        }

        .cart-item-controls {
            justify-content: space-between;
        }

        .cart-summary {
            position: static;
        }
    }
`;
document.head.appendChild(style);
