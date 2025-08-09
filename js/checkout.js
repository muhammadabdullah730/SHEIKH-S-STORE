// Checkout Process Functionality
document.addEventListener('DOMContentLoaded', function() {
    // Initialize checkout steps
    const steps = document.querySelectorAll('.checkout-step');
    const progressSteps = document.querySelectorAll('.progress-steps .step');
    const nextBtns = document.querySelectorAll('.next-btn');
    const backBtns = document.querySelectorAll('.back-btn');
    const editBtns = document.querySelectorAll('.edit-btn');
    const paymentTabs = document.querySelectorAll('.payment-tab');
    const placeOrderBtn = document.querySelector('.place-order');
    
    // Current step tracking
    let currentStep = 1;
    
    // Initialize first step
    showStep(currentStep);
    
    // Next button click handler
    nextBtns.forEach(btn => {
        btn.addEventListener('click', function() {
            const nextStep = parseInt(this.dataset.next);
            if (validateStep(currentStep)) {
                currentStep = nextStep;
                updateProgress();
                showStep(currentStep);
                
                // Update review section if going to step 3
                if (currentStep === 3) {
                    updateReviewSection();
                }
            }
        });
    });
    
    // Back button click handler
    backBtns.forEach(btn => {
        btn.addEventListener('click', function() {
            if (this.dataset.prev) {
                currentStep = parseInt(this.dataset.prev);
                updateProgress();
                showStep(currentStep);
            }
        });
    });
    
    // Edit button click handler
    editBtns.forEach(btn => {
        btn.addEventListener('click', function() {
            const stepToEdit = parseInt(this.dataset.edit);
            currentStep = stepToEdit;
            updateProgress();
            showStep(currentStep);
        });
    });
    
    // Payment tab switching
    paymentTabs.forEach(tab => {
        tab.addEventListener('click', function() {
            const method = this.dataset.method;
            
            // Update active tab
            paymentTabs.forEach(t => t.classList.remove('active'));
            this.classList.add('active');
            
            // Show corresponding content
            document.querySelectorAll('.payment-content').forEach(content => {
                content.classList.remove('active');
            });
            document.querySelector(`.payment-content[data-method="${method}"]`).classList.add('active');
        });
    });
    
    // Place order button
    if (placeOrderBtn) {
        placeOrderBtn.addEventListener('click', function(e) {
            e.preventDefault();
            
            if (!document.getElementById('agreeTerms').checked) {
                showNotification('Please agree to the terms and conditions', 'error');
                return;
            }
            
            // Simulate order processing
            showNotification('Processing your order...', 'loading');
            
            // In a real implementation, this would submit the order
            setTimeout(() => {
                showNotification('Order placed successfully!', 'success');
                
                // Redirect to confirmation page
                setTimeout(() => {
                    window.location.href = 'order-confirmation.html';
                }, 2000);
            }, 3000);
        });
    }
    
    // Helper function to show current step
    function showStep(step) {
        steps.forEach(s => s.classList.remove('active'));
        document.querySelector(`.checkout-step[data-step="${step}"]`).classList.add('active');
        
        // Scroll to top of form
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    }
    
    // Helper function to update progress indicator
    function updateProgress() {
        progressSteps.forEach(step => {
            const stepNum = parseInt(step.dataset.step);
            step.classList.toggle('active', stepNum <= currentStep);
            step.style.opacity = stepNum <= currentStep ? '1' : '0.5';
        });
    }
    
    // Helper function to validate current step
    function validateStep(step) {
        let isValid = true;
        const currentForm = document.querySelector(`.checkout-step[data-step="${step}"]`);
        
        // Check all required fields
        const requiredFields = currentForm.querySelectorAll('[required]');
        requiredFields.forEach(field => {
            if (!field.value.trim()) {
                field.classList.add('error');
                isValid = false;
                
                // Add error message if not already present
                if (!field.nextElementSibling || !field.nextElementSibling.classList.contains('error-message')) {
                    const errorMsg = document.createElement('div');
                    errorMsg.className = 'error-message';
                    errorMsg.textContent = 'This field is required';
                    field.parentNode.insertBefore(errorMsg, field.nextSibling);
                }
            } else {
                field.classList.remove('error');
                if (field.nextElementSibling && field.nextElementSibling.classList.contains('error-message')) {
                    field.nextElementSibling.remove();
                }
                
                // Additional validation for specific fields
                if (field.id === 'email' && !validateEmail(field.value)) {
                    field.classList.add('error');
                    const errorMsg = document.createElement('div');
                    errorMsg.className = 'error-message';
                    errorMsg.textContent = 'Please enter a valid email';
                    field.parentNode.insertBefore(errorMsg, field.nextSibling);
                    isValid = false;
                }
                
                if (field.id === 'cardNumber' && !validateCardNumber(field.value)) {
                    field.classList.add('error');
                    const errorMsg = document.createElement('div');
                    errorMsg.className = 'error-message';
                    errorMsg.textContent = 'Please enter a valid card number';
                    field.parentNode.insertBefore(errorMsg, field.nextSibling);
                    isValid = false;
                }
            }
        });
        
        if (!isValid) {
            showNotification('Please fill all required fields', 'error');
        }
        
        return isValid;
    }
    
    // Helper function to update review section
    function updateReviewSection() {
        // Shipping Information
        document.getElementById('reviewShippingName').textContent = 
            `${document.getElementById('firstName').value} ${document.getElementById('lastName').value}`;
        
        document.getElementById('reviewShippingAddress').textContent = 
            `${document.getElementById('address').value}, ${document.getElementById('city').value}, ${document.getElementById('state').value} ${document.getElementById('zip').value}, ${document.getElementById('country').value}`;
        
        document.getElementById('reviewShippingContact').textContent = 
            `${document.getElementById('email').value} | ${document.getElementById('phone').value}`;
        
        const shippingMethod = document.querySelector('input[name="shipping"]:checked');
        document.getElementById('reviewShippingMethod').textContent = 
            shippingMethod.value === 'standard' ? 'Standard Shipping (Free)' : 'Express Shipping ($15.00)';
        
        // Payment Information
        const activePaymentTab = document.querySelector('.payment-tab.active');
        if (activePaymentTab.dataset.method === 'credit') {
            document.getElementById('reviewPaymentMethod').textContent = 
                `Visa ending in ${document.getElementById('cardNumber').value.slice(-4)}`;
        } else {
            document.getElementById('reviewPaymentMethod').textContent = 
                activePaymentTab.textContent.trim();
        }
        
        // Order Items (simplified - in a real app this would come from cart data)
        const orderProducts = document.querySelectorAll('.order-products .order-product');
        if (orderProducts.length === 0) {
            const productsHtml = `
                <div class="order-product">
                    <div class="order-product-image">
                        <img src="assets/images/products/watch-1.jpg" alt="Royal Chrono Watch">
                    </div>
                    <div class="order-product-details">
                        <div class="order-product-title">Royal Chrono Watch</div>
                        <div class="order-product-variant">Color: Gold | Size: Medium</div>
                        <div class="order-product-price">$349.99</div>
                    </div>
                </div>
                <div class="order-product">
                    <div class="order-product-image">
                        <img src="assets/images/products/shoes-1.jpg" alt="Leather Oxford Shoes">
                    </div>
                    <div class="order-product-details">
                        <div class="order-product-title">Leather Oxford Shoes</div>
                        <div class="order-product-variant">Color: Brown | Size: 10</div>
                        <div class="order-product-price">$189.99</div>
                    </div>
                </div>
            `;
            document.querySelector('#reviewOrder .order-products').innerHTML = productsHtml;
            document.querySelector('.order-summary .order-products').innerHTML = productsHtml;
        }
    }
    
    // Helper function to validate email
    function validateEmail(email) {
        const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return re.test(email);
    }
    
    // Helper function to validate card number (simplified)
    function validateCardNumber(number) {
        const cleaned = number.replace(/\s+/g, '');
        return /^\d{13,16}$/.test(cleaned);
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
    
    // Add error message styles to head
    const style = document.createElement('style');
    style.textContent = `
        .error {
            border-color: var(--accent) !important;
        }
        
        .error-message {
            color: var(--accent);
            font-size: 0.8rem;
            margin-top: 0.25rem;
        }
        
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
    `;
    document.head.appendChild(style);
    
    // Initialize card number formatting
    const cardNumberInput = document.getElementById('cardNumber');
    if (cardNumberInput) {
        cardNumberInput.addEventListener('input', function(e) {
            let value = this.value.replace(/\s+/g, '');
            if (value.length > 0) {
                value = value.match(new RegExp('.{1,4}', 'g')).join(' ');
            }
            this.value = value;
        });
    }
    
    // Initialize card expiry formatting
    const cardExpiryInput = document.getElementById('cardExpiry');
    if (cardExpiryInput) {
        cardExpiryInput.addEventListener('input', function(e) {
            let value = this.value.replace(/\D/g, '');
            if (value.length > 2) {
                value = value.substring(0, 2) + '/' + value.substring(2, 4);
            }
            this.value = value;
        });
    }
});