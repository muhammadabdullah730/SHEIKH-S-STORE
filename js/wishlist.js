// Wishlist Functionality
document.addEventListener('DOMContentLoaded', function() {
    // DOM Elements
    const wishlistItems = document.querySelector('.wishlist-items');
    const emptyWishlist = document.querySelector('.empty-wishlist');
    const wishlistCount = document.getElementById('wishlist-count');
    const clearWishlistBtn = document.querySelector('.btn-clear-wishlist');
    
    // Dummy wishlist data (in a real app, this would come from localStorage or backend)
    let wishlistData = [
        { id: 1, name: "Premium Running Shoes", price: 129.99, image: "assets/images/products/shoe1.jpg", status: "in-stock" },
        { id: 2, name: "Luxury Chronograph Watch", price: 349.99, originalPrice: 399.99, image: "assets/images/products/watch1.jpg", status: "low-stock" },
        { id: 3, name: "Designer Leather Bag", price: 199.99, image: "assets/images/products/bag1.jpg", status: "out-of-stock" }
    ];
    
    // Initialize wishlist
    function updateWishlistUI() {
        // Update count
        wishlistCount.textContent = wishlistData.length;
        
        // Show/hide empty state
        if (wishlistData.length === 0) {
            wishlistItems.style.display = 'none';
            emptyWishlist.style.display = 'block';
        } else {
            wishlistItems.style.display = 'grid';
            emptyWishlist.style.display = 'none';
        }
    }
    
    // Remove item from wishlist
    function removeItem(itemId) {
        const itemElement = document.querySelector(`.wishlist-item[data-id="${itemId}"]`);
        
        if (itemElement) {
            itemElement.classList.add('wishlist-item-remove');
            
            // Remove from DOM after animation completes
            setTimeout(() => {
                wishlistData = wishlistData.filter(item => item.id !== itemId);
                itemElement.remove();
                updateWishlistUI();
                
                // Show notification
                showNotification('Item removed from wishlist');
            }, 500);
        }
    }
    
    // Clear entire wishlist
    function clearWishlist() {
        if (wishlistData.length === 0) return;
        
        if (confirm('Are you sure you want to clear your entire wishlist?')) {
            const items = document.querySelectorAll('.wishlist-item');
            
            // Animate each item removal
            items.forEach((item, index) => {
                setTimeout(() => {
                    item.classList.add('wishlist-item-remove');
                }, index * 100);
            });
            
            // Clear data after animations complete
            setTimeout(() => {
                wishlistData = [];
                wishlistItems.innerHTML = '';
                updateWishlistUI();
                showNotification('Wishlist cleared');
            }, items.length * 100 + 500);
        }
    }
    
    // Add to cart functionality (dummy)
    function addToCart(itemId) {
        const item = wishlistData.find(item => item.id === itemId);
        if (item) {
            // In a real app, this would add to cart
            showNotification(`${item.name} added to cart`);
            
            // Pulse animation feedback
            const btn = document.querySelector(`.wishlist-item[data-id="${itemId}"] .btn-add-to-cart`);
            if (btn) {
                btn.classList.add('wishlist-item-added');
                setTimeout(() => {
                    btn.classList.remove('wishlist-item-added');
                }, 500);
            }
        }
    }
    
    // View product functionality
    function viewProduct(itemId) {
        // In a real app, this would redirect to product page
        console.log(`Viewing product ${itemId}`);
        // window.location.href = `product-detail.html?id=${itemId}`;
    }
    
    // Show notification
    function showNotification(message) {
        const notification = document.createElement('div');
        notification.className = 'notification';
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
    
    // Event Delegation for dynamic elements
    wishlistItems.addEventListener('click', function(e) {
        const itemElement = e.target.closest('.wishlist-item');
        if (!itemElement) return;
        
        const itemId = parseInt(itemElement.dataset.id);
        
        // Remove button
        if (e.target.closest('.btn-remove-wishlist')) {
            e.preventDefault();
            removeItem(itemId);
        }
        
        // Add to cart button
        if (e.target.closest('.btn-add-to-cart')) {
            e.preventDefault();
            addToCart(itemId);
        }
        
        // View product button
        if (e.target.closest('.btn-view-product')) {
            e.preventDefault();
            viewProduct(itemId);
        }
    });
    
    // Clear wishlist button
    clearWishlistBtn.addEventListener('click', function(e) {
        e.preventDefault();
        clearWishlist();
    });
    
    // Initialize UI
    updateWishlistUI();
});