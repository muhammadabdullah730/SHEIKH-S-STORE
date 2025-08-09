// Shop Page Functionality
document.addEventListener('DOMContentLoaded', function() {
    // DOM Elements
    const filterToggleBtn = document.getElementById('filter-toggle-btn');
    const closeFiltersBtn = document.getElementById('close-filters');
    const filtersSidebar = document.getElementById('filters-sidebar');
    const sortSelect = document.getElementById('sort-by');
    const productsContainer = document.getElementById('products-container');
    const productsCount = document.getElementById('products-count');
    const viewOptions = document.querySelectorAll('.view-option');
    const quickViewBtns = document.querySelectorAll('.btn-quickview');
    const closeModalBtn = document.getElementById('close-modal');
    const modalOverlay = document.getElementById('modal-overlay');
    const quickViewModal = document.getElementById('quick-view-modal');
    const modalProduct = document.querySelector('.modal-product');
    const wishlistBtns = document.querySelectorAll('.btn-wishlist');
    const addToCartBtns = document.querySelectorAll('.btn-add-to-cart');
    const applyFiltersBtn = document.querySelector('.btn-apply-filters');
    const resetFiltersBtn = document.querySelector('.btn-reset-filters');
    const mobileMenuToggle = document.querySelector('.mobile-menu-toggle');
    const mobileNav = document.querySelector('.mobile-nav');
    const mobileNavClose = document.querySelector('.mobile-nav-close');
    const mobileNavOverlay = document.querySelector('.mobile-nav-overlay');
    
    // Dummy product data
    const products = [
        {
            id: 1,
            title: "Premium Running Shoes",
            price: 129.99,
            originalPrice: 149.99,
            image: "assets/images/products/shoe1.jpg",
            category: "shoes",
            color: "black",
            size: "m",
            brand: "nike",
            rating: 4.5,
            ratingCount: 24,
            isNew: true,
            isPopular: true,
            description: "Experience ultimate comfort with our premium running shoes. Designed for performance and style, these shoes feature advanced cushioning technology and breathable materials to keep you comfortable all day long."
        },
        // Add all other products from previous implementation
        // ...
    ];

    // Initialize the shop
    function initShop() {
        renderProducts();
        setupEventListeners();
    }

    // Render products to the page
    function renderProducts() {
        productsContainer.innerHTML = '';
        
        products.forEach(product => {
            const productCard = document.createElement('div');
            productCard.className = 'product-card';
            productCard.dataset.id = product.id;
            productCard.dataset.category = product.category;
            productCard.dataset.price = product.price;
            productCard.dataset.color = product.color;
            productCard.dataset.size = product.size;
            productCard.dataset.brand = product.brand;
            productCard.dataset.new = product.isNew;
            productCard.dataset.popular = product.isPopular;
            
            productCard.innerHTML = `
                ${product.isNew || product.isPopular ? `
                <div class="product-badges">
                    ${product.isNew ? '<span class="badge-new">New</span>' : ''}
                    ${product.isPopular ? '<span class="badge-popular">Hot</span>' : ''}
                </div>` : ''}
                <div class="product-image">
                    <img src="${product.image}" alt="${product.title}">
                    <div class="product-actions">
                        <button class="btn-wishlist"><i class="far fa-heart"></i></button>
                        <button class="btn-quickview"><i class="far fa-eye"></i></button>
                    </div>
                </div>
                <div class="product-details">
                    <h3 class="product-title">${product.title}</h3>
                    <div class="product-price">
                        <span class="current-price">$${product.price.toFixed(2)}</span>
                        ${product.originalPrice ? `<span class="original-price">$${product.originalPrice.toFixed(2)}</span>` : ''}
                    </div>
                    <div class="product-rating">
                        ${renderRatingStars(product.rating)}
                        <span class="rating-count">(${product.ratingCount})</span>
                    </div>
                    <button class="btn-add-to-cart">Add to Cart</button>
                </div>
            `;
            
            productsContainer.appendChild(productCard);
        });
        
        // Update product count
        productsCount.textContent = products.length;
    }

    // Render rating stars
    function renderRatingStars(rating) {
        let stars = '';
        const fullStars = Math.floor(rating);
        const hasHalfStar = rating % 1 >= 0.5;
        
        for (let i = 1; i <= 5; i++) {
            if (i <= fullStars) {
                stars += '<i class="fas fa-star"></i>';
            } else if (i === fullStars + 1 && hasHalfStar) {
                stars += '<i class="fas fa-star-half-alt"></i>';
            } else {
                stars += '<i class="far fa-star"></i>';
            }
        }
        
        return stars;
    }

    // Setup all event listeners
    function setupEventListeners() {
        // Mobile menu toggle
        mobileMenuToggle.addEventListener('click', toggleMobileNav);
        mobileNavClose.addEventListener('click', toggleMobileNav);
        mobileNavOverlay.addEventListener('click', toggleMobileNav);
        
        // Filter toggle
        filterToggleBtn.addEventListener('click', toggleFiltersSidebar);
        closeFiltersBtn.addEventListener('click', toggleFiltersSidebar);
        
        // Sort products
        sortSelect.addEventListener('change', function() {
            sortProducts(this.value);
        });
        
        // View options
        viewOptions.forEach(option => {
            option.addEventListener('click', function() {
                viewOptions.forEach(opt => opt.classList.remove('active'));
                this.classList.add('active');
                
                if (this.dataset.view === 'grid') {
                    productsContainer.classList.remove('list-view');
                    productsContainer.classList.add('grid-view');
                } else {
                    productsContainer.classList.remove('grid-view');
                    productsContainer.classList.add('list-view');
                }
            });
        });
        
        // Quick view modal
        document.addEventListener('click', function(e) {
            if (e.target.closest('.btn-quickview')) {
                const productCard = e.target.closest('.product-card');
                const productId = parseInt(productCard.dataset.id);
                const product = products.find(p => p.id === productId);
                
                if (product) {
                    showQuickView(product);
                }
            }
        });
        
        closeModalBtn.addEventListener('click', closeModal);
        modalOverlay.addEventListener('click', closeModal);
        
        // Wishlist functionality
        document.addEventListener('click', function(e) {
            if (e.target.closest('.btn-wishlist')) {
                const btn = e.target.closest('.btn-wishlist');
                btn.classList.toggle('active');
                
                const productCard = btn.closest('.product-card');
                const productId = productCard.dataset.id;
                const productTitle = productCard.querySelector('.product-title').textContent;
                
                if (btn.classList.contains('active')) {
                    showNotification(`${productTitle} added to wishlist`);
                } else {
                    showNotification(`${productTitle} removed from wishlist`);
                }
            }
        });
        
        // Add to cart functionality
        document.addEventListener('click', function(e) {
            if (e.target.closest('.btn-add-to-cart')) {
                const productCard = e.target.closest('.product-card');
                const productTitle = productCard.querySelector('.product-title').textContent;
                showNotification(`${productTitle} added to cart`);
            }
        });
        
        // Price range slider
        const priceMinSlider = document.getElementById('price-min');
        const priceMaxSlider = document.getElementById('price-max');
        const minPriceDisplay = document.getElementById('min-price');
        const maxPriceDisplay = document.getElementById('max-price');
        
        priceMinSlider.addEventListener('input', function() {
            if (parseInt(this.value) > parseInt(priceMaxSlider.value)) {
                priceMaxSlider.value = this.value;
                maxPriceDisplay.textContent = `$${this.value}`;
            }
            minPriceDisplay.textContent = `$${this.value}`;
        });
        
        priceMaxSlider.addEventListener('input', function() {
            if (parseInt(this.value) < parseInt(priceMinSlider.value)) {
                priceMinSlider.value = this.value;
                minPriceDisplay.textContent = `$${this.value}`;
            }
            maxPriceDisplay.textContent = `$${this.value}`;
        });
        
        // Apply filters
        applyFiltersBtn.addEventListener('click', function() {
            filterProducts();
            toggleFiltersSidebar();
        });
        
        // Reset filters
        resetFiltersBtn.addEventListener('click', resetFilters);
    }

    // Toggle mobile navigation
    function toggleMobileNav() {
        mobileNav.classList.toggle('active');
        mobileNavOverlay.classList.toggle('active');
        document.body.classList.toggle('no-scroll');
    }

    // Toggle filters sidebar
    function toggleFiltersSidebar() {
        filtersSidebar.classList.toggle('active');
        document.body.classList.toggle('no-scroll');
    }

    // Sort products
    function sortProducts(sortBy) {
        const productCards = Array.from(document.querySelectorAll('.product-card'));
        
        productCards.sort((a, b) => {
            const aPrice = parseFloat(a.dataset.price);
            const bPrice = parseFloat(b.dataset.price);
            const aName = a.querySelector('.product-title').textContent.toLowerCase();
            const bName = b.querySelector('.product-title').textContent.toLowerCase();
            const aNew = a.dataset.new === 'true';
            const bNew = b.dataset.new === 'true';
            const aPopular = a.dataset.popular === 'true';
            const bPopular = b.dataset.popular === 'true';
            
            switch(sortBy) {
                case 'price-low':
                    return aPrice - bPrice;
                case 'price-high':
                    return bPrice - aPrice;
                case 'name-asc':
                    return aName.localeCompare(bName);
                case 'name-desc':
                    return bName.localeCompare(aName);
                case 'newest':
                    return aNew === bNew ? 0 : aNew ? -1 : 1;
                case 'popular':
                    return aPopular === bPopular ? 0 : aPopular ? -1 : 1;
                default:
                    return 0;
            }
        });
        
        productsContainer.innerHTML = '';
        productCards.forEach(card => productsContainer.appendChild(card));
    }

    // Show quick view modal
    function showQuickView(product) {
        modalProduct.innerHTML = `
            <div class="modal-product-image">
                <img src="${product.image}" alt="${product.title}">
            </div>
            <div class="modal-product-details">
                <h2 class="modal-product-title">${product.title}</h2>
                <div class="modal-product-price">
                    <span class="modal-current-price">$${product.price.toFixed(2)}</span>
                    ${product.originalPrice ? `<span class="modal-original-price">$${product.originalPrice.toFixed(2)}</span>` : ''}
                </div>
                <div class="modal-product-rating">
                    ${renderRatingStars(product.rating)}
                    <span class="modal-rating-count">(${product.ratingCount})</span>
                </div>
                <p class="modal-product-description">${product.description}</p>
                
                <div class="modal-product-options">
                    <div class="modal-option-group">
                        <span class="modal-option-title">Color</span>
                        <div class="modal-color-options">
                            <div class="modal-color-option active" style="background-color: #000;"></div>
                            <div class="modal-color-option" style="background-color: #fff; border: 1px solid #eee;"></div>
                            <div class="modal-color-option" style="background-color: #3498db;"></div>
                        </div>
                    </div>
                    
                    <div class="modal-option-group">
                        <span class="modal-option-title">Size</span>
                        <div class="modal-size-options">
                            <div class="modal-size-option">XS</div>
                            <div class="modal-size-option active">S</div>
                            <div class="modal-size-option">M</div>
                            <div class="modal-size-option">L</div>
                            <div class="modal-size-option">XL</div>
                        </div>
                    </div>
                    
                    <div class="modal-quantity">
                        <span class="modal-quantity-label">Quantity:</span>
                        <div class="modal-quantity-selector">
                            <button class="modal-quantity-btn minus">-</button>
                            <input type="number" class="modal-quantity-input" value="1" min="1">
                            <button class="modal-quantity-btn plus">+</button>
                        </div>
                    </div>
                </div>
                
                <div class="modal-action-buttons">
                    <button class="modal-add-to-cart">Add to Cart</button>
                    <button class="modal-buy-now">Buy Now</button>
                </div>
            </div>
        `;
        
        quickViewModal.style.display = 'block';
        document.body.classList.add('no-scroll');
        
        // Add event listeners for modal elements
        const colorOptions = modalProduct.querySelectorAll('.modal-color-option');
        const sizeOptions = modalProduct.querySelectorAll('.modal-size-option');
        const minusBtn = modalProduct.querySelector('.modal-quantity-btn.minus');
        const plusBtn = modalProduct.querySelector('.modal-quantity-btn.plus');
        const quantityInput = modalProduct.querySelector('.modal-quantity-input');
        const modalAddToCart = modalProduct.querySelector('.modal-add-to-cart');
        const modalBuyNow = modalProduct.querySelector('.modal-buy-now');
        
        colorOptions.forEach(option => {
            option.addEventListener('click', function() {
                colorOptions.forEach(opt => opt.classList.remove('active'));
                this.classList.add('active');
            });
        });
        
        sizeOptions.forEach(option => {
            option.addEventListener('click', function() {
                sizeOptions.forEach(opt => opt.classList.remove('active'));
                this.classList.add('active');
            });
        });
        
        minusBtn.addEventListener('click', function() {
            let value = parseInt(quantityInput.value);
            if (value > 1) {
                quantityInput.value = value - 1;
            }
        });
        
        plusBtn.addEventListener('click', function() {
            let value = parseInt(quantityInput.value);
            quantityInput.value = value + 1;
        });
        
        modalAddToCart.addEventListener('click', function() {
            closeModal();
            showNotification(`${product.title} added to cart`);
        });
        
        modalBuyNow.addEventListener('click', function() {
            closeModal();
            showNotification(`Proceeding to checkout with ${product.title}`);
        });
    }

    // Close modal
    function closeModal() {
        quickViewModal.style.display = 'none';
        document.body.classList.remove('no-scroll');
    }

    // Filter products
    function filterProducts() {
        const productCards = document.querySelectorAll('.product-card');
        let visibleCount = 0;
        
        // Get current filter values
        const priceMin = parseInt(document.getElementById('price-min').value);
        const priceMax = parseInt(document.getElementById('price-max').value);
        const categories = Array.from(document.querySelectorAll('input[name="category"]:checked')).map(cb => cb.value);
        const colors = Array.from(document.querySelectorAll('input[name="color"]:checked')).map(cb => cb.value);
        const sizes = Array.from(document.querySelectorAll('input[name="size"]:checked')).map(cb => cb.value);
        const brands = Array.from(document.querySelectorAll('input[name="brand"]:checked')).map(cb => cb.value);
        
        productCards.forEach(card => {
            const price = parseFloat(card.dataset.price);
            const category = card.dataset.category;
            const color = card.dataset.color;
            const size = card.dataset.size;
            const brand = card.dataset.brand;
            
            // Check all filters
            const priceMatch = price >= priceMin && price <= priceMax;
            const categoryMatch = categories.length === 0 || categories.includes(category);
            const colorMatch = colors.length === 0 || colors.includes(color);
            const sizeMatch = sizes.length === 0 || sizes.includes(size);
            const brandMatch = brands.length === 0 || brands.includes(brand);
            
            if (priceMatch && categoryMatch && colorMatch && sizeMatch && brandMatch) {
                card.style.display = 'block';
                visibleCount++;
            } else {
                card.style.display = 'none';
            }
        });
        
        // Update product count and filter count
        productsCount.textContent = visibleCount;
        document.querySelector('.filter-count').textContent = 
            categories.length + colors.length + sizes.length + brands.length;
    }

    // Reset all filters
    function resetFilters() {
        // Reset checkboxes
        document.querySelectorAll('.filter-option input').forEach(checkbox => {
            checkbox.checked = false;
        });
        
        // Reset price range
        document.getElementById('price-min').value = 50;
        document.getElementById('price-max').value = 500;
        document.getElementById('min-price').textContent = '$50';
        document.getElementById('max-price').textContent = '$500';
        
        // Reset filter count
        document.querySelector('.filter-count').textContent = '0';
        
        // Show all products
        document.querySelectorAll('.product-card').forEach(card => {
            card.style.display = 'block';
        });
        
        // Update product count
        productsCount.textContent = document.querySelectorAll('.product-card').length;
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

    // Initialize the shop
    initShop();
});