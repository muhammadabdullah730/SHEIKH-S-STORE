// Order Tracking Functionality
document.addEventListener('DOMContentLoaded', function() {
    // DOM Elements
    const trackingForm = document.getElementById('tracking-form');
    const trackingResults = document.getElementById('tracking-results');
    const noResults = document.getElementById('no-results');
    const tryAgainBtn = document.getElementById('try-again');
    
    // Dummy order data (in a real app, this would come from an API)
    const dummyOrders = {
        'SHK12345678': {
            orderNumber: 'SHK12345678',
            orderDate: 'October 15, 2023',
            deliveryDate: 'October 22, 2023',
            shippingMethod: 'Express Shipping',
            carrier: 'DHL Express',
            status: 'shipped',
            progress: 75, // Percentage of progress
            activeStep: 4, // Which step is active
            completedSteps: [1, 2, 3], // Which steps are completed
            items: [
                {
                    name: 'Premium Running Shoes',
                    price: 129.99,
                    image: 'assets/images/products/shoe1.jpg',
                    quantity: 1,
                    status: 'shipped'
                },
                {
                    name: 'Luxury Chronograph Watch',
                    price: 349.99,
                    image: 'assets/images/products/watch1.jpg',
                    quantity: 1,
                    status: 'processing'
                }
            ],
            shippingAddress: {
                name: 'John Doe',
                street: '123 Main Street',
                city: 'New York, NY 10001',
                country: 'United States',
                phone: '(123) 456-7890'
            }
        },
        'SHK87654321': {
            orderNumber: 'SHK87654321',
            orderDate: 'October 10, 2023',
            deliveryDate: 'October 15, 2023',
            shippingMethod: 'Standard Shipping',
            carrier: 'FedEx',
            status: 'delivered',
            progress: 100,
            activeStep: 5,
            completedSteps: [1, 2, 3, 4],
            items: [
                {
                    name: 'Designer Leather Bag',
                    price: 199.99,
                    image: 'assets/images/products/bag1.jpg',
                    quantity: 1,
                    status: 'delivered'
                }
            ],
            shippingAddress: {
                name: 'Jane Smith',
                street: '456 Oak Avenue',
                city: 'Los Angeles, CA 90001',
                country: 'United States',
                phone: '(987) 654-3210'
            }
        }
    };
    
    // Form submission handler
    trackingForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        const orderNumber = document.getElementById('order-number').value.trim();
        const email = document.getElementById('email').value.trim();
        
        // Simple validation
        if (!orderNumber || !email) {
            showNotification('Please fill in all fields', 'error');
            return;
        }
        
        // Check if order exists (dummy check)
        if (dummyOrders[orderNumber]) {
            // Show tracking results
            displayOrderDetails(dummyOrders[orderNumber]);
            trackingResults.style.display = 'block';
            noResults.style.display = 'none';
            
            // Scroll to results
            setTimeout(() => {
                trackingResults.scrollIntoView({ behavior: 'smooth' });
            }, 300);
        } else {
            // Show no results
            trackingResults.style.display = 'none';
            noResults.style.display = 'block';
            
            // Scroll to no results
            setTimeout(() => {
                noResults.scrollIntoView({ behavior: 'smooth' });
            }, 300);
        }
    });
    
    // Try again button handler
    tryAgainBtn.addEventListener('click', function() {
        trackingResults.style.display = 'none';
        noResults.style.display = 'none';
        
        // Scroll to form
        setTimeout(() => {
            trackingForm.scrollIntoView({ behavior: 'smooth' });
        }, 300);
    });
    
    // Display order details
    function displayOrderDetails(order) {
        // Update order summary
        document.getElementById('display-order-number').textContent = order.orderNumber;
        document.getElementById('order-date').textContent = order.orderDate;
        document.getElementById('delivery-date').textContent = order.deliveryDate;
        document.getElementById('shipping-method').textContent = order.shippingMethod;
        document.getElementById('carrier').textContent = order.carrier;
        
        // Update status badge
        const statusBadge = document.getElementById('order-status-badge');
        statusBadge.textContent = order.status.charAt(0).toUpperCase() + order.status.slice(1);
        statusBadge.className = 'order-status-badge ' + order.status;
        
        // Update progress tracker
        updateProgressTracker(order);
        
        // Update order items
        updateOrderItems(order.items);
        
        // Update shipping address
        updateShippingAddress(order.shippingAddress);
    }
    
    // Update progress tracker
    function updateProgressTracker(order) {
        // Update progress fill
        const progressFill = document.querySelector('.progress-fill');
        progressFill.style.width = order.progress + '%';
        
        // Update steps
        const steps = document.querySelectorAll('.progress-step');
        steps.forEach(step => {
            const stepNum = parseInt(step.dataset.step);
            
            // Reset classes
            step.classList.remove('completed', 'active');
            
            // Add appropriate classes
            if (order.completedSteps.includes(stepNum)) {
                step.classList.add('completed');
            }
            
            if (stepNum === order.activeStep) {
                step.classList.add('active');
            }
        });
    }
    
    // Update order items
    function updateOrderItems(items) {
        const itemsList = document.querySelector('.items-list');
        itemsList.innerHTML = '';
        
        items.forEach(item => {
            const itemElement = document.createElement('div');
            itemElement.className = 'order-item';
            
            itemElement.innerHTML = `
                <div class="item-image">
                    <img src="${item.image}" alt="${item.name}">
                </div>
                <div class="item-details">
                    <h4>${item.name}</h4>
                    <div class="item-price">$${item.price.toFixed(2)}</div>
                    <div class="item-quantity">Qty: ${item.quantity}</div>
                </div>
                <div class="item-status">
                    <span class="status-badge ${item.status}">${item.status.charAt(0).toUpperCase() + item.status.slice(1)}</span>
                </div>
            `;
            
            itemsList.appendChild(itemElement);
        });
    }
    
    // Update shipping address
    function updateShippingAddress(address) {
        document.getElementById('shipping-name').textContent = address.name;
        document.getElementById('shipping-street').textContent = address.street;
        document.getElementById('shipping-city').textContent = address.city;
        document.getElementById('shipping-country').textContent = address.country;
        document.getElementById('shipping-phone').textContent = 'Phone: ' + address.phone;
    }
    
    // Show notification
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
                notification.remove();
            }, 300);
        }, 3000);
    }
    
    // Action buttons functionality (dummy)
    document.querySelectorAll('.btn-action').forEach(btn => {
        btn.addEventListener('click', function() {
            const action = this.classList.contains('contact-support') ? 'Contact Support' :
                          this.classList.contains('request-return') ? 'Request Return' :
                          'Download Invoice';
            
            showNotification(`${action} action triggered (demo)`);
        });
    });
});