// Order Confirmation Page Functionality
document.addEventListener('DOMContentLoaded', function() {
    // Set current date
    const today = new Date();
    const options = { year: 'numeric', month: 'long', day: 'numeric' };
    document.getElementById('order-date').textContent = today.toLocaleDateString('en-US', options);
    
    // In a real implementation, you would:
    // 1. Get order details from URL parameters or session storage
    // 2. Populate all order information dynamically
    // 3. Handle any post-purchase actions
    
    // Example of dynamic data population (simulated)
    const orderData = {
        number: 'SHK-2023-' + Math.floor(100000 + Math.random() * 900000),
        date: today,
        total: 583.18,
        paymentMethod: 'Visa ending in 4242',
        shippingAddress: {
            name: 'Ahmed Al-Farsi',
            street: '123 Luxury Tower',
            city: 'Dubai Marina',
            region: 'Dubai',
            country: 'UAE',
            phone: '+971 50 123 4567'
        },
        items: [
            {
                name: 'Royal Chrono Watch',
                image: 'assets/images/products/watch-1.jpg',
                variant: 'Color: Gold | Size: Medium',
                sku: 'RCW-2023-GLD',
                quantity: 1,
                price: 349.99
            },
            {
                name: 'Leather Oxford Shoes',
                image: 'assets/images/products/shoes-1.jpg',
                variant: 'Color: Brown | Size: 10',
                sku: 'LOX-2023-BRN',
                quantity: 1,
                price: 189.99
            }
        ],
        subtotal: 539.98,
        shipping: 0,
        tax: 43.20
    };
    
    // Simulate loading order details
    setTimeout(() => {
        // Populate order details
        document.querySelector('.order-number').textContent = 'Order #' + orderData.number;
        document.querySelector('.order-total').textContent = '$' + orderData.total.toFixed(2);
        
        // Populate shipping address
        const addressEl = document.querySelector('.shipping-address address');
        addressEl.innerHTML = `
            <p>${orderData.shippingAddress.name}</p>
            <p>${orderData.shippingAddress.street}</p>
            <p>${orderData.shippingAddress.city}</p>
            <p>${orderData.shippingAddress.region}, ${orderData.shippingAddress.country}</p>
            <p>${orderData.shippingAddress.phone}</p>
        `;
        
        // Calculate delivery date (3-5 business days)
        const deliveryDate = new Date(today);
        deliveryDate.setDate(deliveryDate.getDate() + 3);
        const deliveryEndDate = new Date(deliveryDate);
        deliveryEndDate.setDate(deliveryEndDate.getDate() + 2);
        
        const deliveryOptions = { month: 'short', day: 'numeric', year: 'numeric' };
        const deliveryRange = `${deliveryDate.toLocaleDateString('en-US', deliveryOptions)} - ${deliveryEndDate.toLocaleDateString('en-US', deliveryOptions)}`;
        document.querySelector('.delivery-time').textContent = `Estimated delivery: ${deliveryRange}`;
        
        // Update order totals
        document.querySelectorAll('.order-total').forEach(el => {
            el.textContent = '$' + orderData.total.toFixed(2);
        });
        
        document.querySelector('#reviewSubtotal').textContent = '$' + orderData.subtotal.toFixed(2);
        document.querySelector('#reviewTax').textContent = '$' + orderData.tax.toFixed(2);
        document.querySelector('#reviewTotal').textContent = '$' + orderData.total.toFixed(2);
        
    }, 500);
    
    // Add animation for confirmation icon
    const confirmationIcon = document.querySelector('.confirmation-icon');
    confirmationIcon.style.transform = 'scale(0)';
    confirmationIcon.style.opacity = '0';
    
    setTimeout(() => {
        confirmationIcon.style.transition = 'all 0.5s cubic-bezier(0.68, -0.55, 0.265, 1.55)';
        confirmationIcon.style.transform = 'scale(1)';
        confirmationIcon.style.opacity = '1';
    }, 300);
    
    // Add print order functionality
    const printOrder = () => {
        window.print();
    };
    
    // Add event listener if print button exists
    const printBtn = document.querySelector('.print-btn');
    if (printBtn) {
        printBtn.addEventListener('click', printOrder);
    }
    
    // Track order conversion in analytics (simulated)
    console.log('Order completed:', orderData);
});