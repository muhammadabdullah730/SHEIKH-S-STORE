// Shopping Cart Functionality
document.addEventListener('DOMContentLoaded', function() {
    // Quantity Selectors
    const quantitySelectors = document.querySelectorAll('.quantity-selector');
    
    quantitySelectors.forEach(selector => {
        const minusBtn = selector.querySelector('.minus');
        const plusBtn = selector.querySelector('.plus');
        const input = selector.querySelector('input');
        
        minusBtn.addEventListener('click', function() {
            let value = parseInt(input.value);
            if (value > 1) {
                input.value = value - 1;
                updateCartItem(this.closest('.cart-item'));
            }
        });
        
        plusBtn.addEventListener('click', function() {
            let value = parseInt(input.value);
            if (value < 10) {
                input.value = value + 1;
                updateCartItem(this.closest('.cart-item'));
            }
        });
        
        input.addEventListener('change', function() {
            let value = parseInt(this.value);
            if (isNaN(value)) {
                this.value = 1;
            } else if (value < 1) {
                this.value = 1;
            } else if (value > 10) {
                this.value = 10;
            }
            updateCartItem(this.closest('.cart-item'));
        });
    });
    
    // Remove Buttons
    const removeBtns = document.querySelectorAll('.remove-btn');
    
    removeBtns.forEach(btn => {
        btn.addEventListener('click', function() {
            const cartItem = this.closest('.cart-item');
            showNotification('Item removed from cart');
            cartItem.classList.add('removing');
            
            setTimeout(() => {
                cartItem.remove();
                updateCartSummary();
                
                // If cart is empty, show empty state
                if (document.querySelectorAll('.cart-item').length === 0) {
                    showEmptyCart();
                }
            }, 300);
        });
    });
    
    // Update Cart Button
    const updateCartBtn = document.querySelector('.update-cart');
    if (updateCartBtn) {
        updateCartBtn.addEventListener('click', function() {
            showNotification('Cart updated');
            updateCartSummary();
        });
    }
    
    // Coupon Application
    const applyCouponBtn = document.querySelector('.apply-coupon');
    if (applyCouponBtn) {
        applyCouponBtn.addEventListener('click', function() {
            const couponInput = document.getElementById('coupon');
            const couponCode = couponInput.value.trim();
            
            if (couponCode === '') {
                showNotification('Please enter a coupon code', 'error');
                return;
            }
            
            // Simulate coupon validation
            showNotification('Applying coupon...', 'loading');
            
            setTimeout(() => {
                if (couponCode.toUpperCase() === 'SHEIKH10') {
                    showNotification('Coupon applied! 10% discount', 'success');
                    applyDiscount(0.1);
                } else {
                    showNotification('Invalid coupon code', 'error');
                }
            }, 1500);
        });
    }
    
    // Helper function to update cart item totals
    function updateCartItem(item) {
        const price = parseFloat(item.querySelector('.item-price').textContent.replace('$', ''));
        const quantity = parseInt(item.querySelector('input').value);
        const total = price * quantity;
        
        item.querySelector('.item-total').textContent = '$' + total.toFixed(2);
        updateCartSummary();
    }
    
    // Helper function to update cart summary
    function updateCartSummary() {
        let subtotal = 0;
        const items = document.querySelectorAll('.cart-item');
        
        items.forEach(item => {
            const itemTotal = parseFloat(item.querySelector('.item-total').textContent.replace('$', ''));
            subtotal += itemTotal;
        });
        
        const tax = subtotal * 0.08; // 8% tax
        const total = subtotal + tax;
        
        document.querySelector('.summary-row:nth-child(1) span:last-child').textContent = '$' + subtotal.toFixed(2);
        document.querySelector('.summary-row:nth-child(3) span:last-child').textContent = '$' + tax.toFixed(2);
        document.querySelector('.summary-row.total span:last-child').textContent = '$' + total.toFixed(2);
        
        // Update cart count in header
        updateCartCount(items.length);
    }
    
    // Helper function to apply discount
    function applyDiscount(discount) {
        const subtotalEl = document.querySelector('.summary-row:nth-child(1) span:last-child');
        const totalEl = document.querySelector('.summary-row.total span:last-child');
        
        let subtotal = parseFloat(subtotalEl.textContent.replace('$', ''));
        const discountAmount = subtotal * discount;
        subtotal -= discountAmount;
        
        const tax = subtotal * 0.08;
        const total = subtotal + tax;
        
        // Add discount row if not already present
        if (!document.querySelector('.discount-row')) {
            const shippingRow = document.querySelector('.summary-row:nth-child(2)');
            const discountRow = document.createElement('div');
            discountRow.className = 'summary-row discount-row';
            discountRow.innerHTML = `
                <span>Discount</span>
                <span class="discount-amount">-$${discountAmount.toFixed(2)}</span>
            `;
            shippingRow.after(discountRow);
        } else {
            document.querySelector('.discount-amount').textContent = '-$' + discountAmount.toFixed(2);
        }
        
        subtotalEl.textContent = '$' + subtotal.toFixed(2);
        document.querySelector('.summary-row:nth-child(3) span:last-child').textContent = '$' + tax.toFixed(2);
        totalEl.textContent = '$' + total.toFixed(2);
    }
    
    // Helper function to show empty cart state
    function showEmptyCart() {
        const cartItemsSection = document.querySelector('.cart-items');
        cartItemsSection.innerHTML = `
            <div class="empty-cart">
                <i class="fas fa-shopping-cart"></i>
                <h3>Your cart is empty</h3>
                <p>Continue browsing <a href="shop.html">our store</a> to find products you like</p>
                <a href="shop.html" class="btn btn-primary">Continue Shopping</a>
            </div>
        `;
        
        // Add styles for empty cart
        const style = document.createElement('style');
        style.textContent = `
            .empty-cart {
                text-align: center;
                padding: 3rem 0;
            }
            
            .empty-cart i {
                font-size: 3rem;
                color: #ddd;
                margin-bottom: 1.5rem;
            }
            
            .empty-cart h3 {
                font-size: 1.5rem;
                margin-bottom: 0.5rem;
                color: var(--dark);
            }
            
            .empty-cart p {
                color: var(--text-light);
                margin-bottom: 1.5rem;
            }
            
            .empty-cart a {
                color: var(--primary);
            }
            
            .empty-cart .btn {
                margin-top: 1rem;
            }
        `;
        document.head.appendChild(style);
    }
    
    // Helper function to show notifications
    function showNotification(message, type = 'success') {
        const notification = document.createElement('div');
        notification.className = `notification ${type}`;
        notification.textContent = message;
        document.body.appendChild(notification);
        
        setTimeout(() => {
            notification.classList.add('show');
        }, 10);
        
        setTimeout(() => {
            notification.classList.remove('show');
            setTimeout(() => {
                document.body.removeChild(notification);
            }, 300);
        }, 3000);
    }
    
    // Helper function to update cart count in header
    function updateCartCount(count) {
        const cartCounts = document.querySelectorAll('.cart-count');
        cartCounts.forEach(el => {
            el.textContent = count;
        });
    }
    
    // Add notification styles to head
    const style = document.createElement('style');
    style.textContent = `
        .notification {
            position: fixed;
            bottom: 20px;
            left: 50%;
            transform: translateX(-50%) translateY(100px);
            background: var(--primary);
            color: white;
            padding: 1rem 2rem;
            border-radius: 50px;
            box-shadow: 0 10px 15px -3px rgba(0, 0, 0, 0.1);
            z-index: 1000;
            transition: transform 0.3s ease;
        }
        
        .notification.show {
            transform: translateX(-50%) translateY(0);
        }
        
        .notification.error {
            background: var(--accent);
        }
        
        .notification.loading {
            background: var(--dark);
        }
        
        .cart-item.removing {
            opacity: 0;
            transform: translateX(-50px);
            transition: all 0.3s ease;
        }
    `;
    document.head.appendChild(style);
    
    // Initialize cart summary
    updateCartSummary();
});