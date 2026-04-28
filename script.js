
// ===== Product Data =====
const products = [
    {
        id: 1,
        name: "Real Madrid Home Kit 2024/25",
        club: "Real Madrid",
        price: 89.99,
        category: "jerseys",
        image: "https://images.unsplash.com/photo-1529900748604-07564a03e7a6?w=400&h=500&fit=crop",
        images: [
            "https://images.unsplash.com/photo-1529900748604-07564a03e7a6?w=600&h=600&fit=crop",
            "https://images.unsplash.com/photo-1579952363873-27f3bade9f55?w=600&h=600&fit=crop",
            "https://images.unsplash.com/photo-1517466787929-bc90951d0974?w=600&h=600&fit=crop"
        ],
        badge: "Bestseller",
        description: "The official Real Madrid home kit for the 2024/25 season. Features moisture-wicking technology and the iconic white design with gold accents. Made with 100% recycled polyester.",
        sizes: ["S", "M", "L", "XL", "XXL"]
    },
    {
        id: 2,
        name: "Barcelona Away Kit 2024/25",
        club: "Barcelona",
        price: 89.99,
        category: "jerseys",
        image: "https://images.unsplash.com/photo-1517466787929-bc90951d0974?w=400&h=500&fit=crop",
        images: [
            "https://images.unsplash.com/photo-1517466787929-bc90951d0974?w=600&h=600&fit=crop",
            "https://images.unsplash.com/photo-1579952363873-27f3bade9f55?w=600&h=600&fit=crop",
            "https://images.unsplash.com/photo-1529900748604-07564a03e7a6?w=600&h=600&fit=crop"
        ],
        badge: "New",
        description: "Barcelona's stunning away kit featuring the club's historic colors reimagined for the modern era. Lightweight fabric with advanced ventilation.",
        sizes: ["S", "M", "L", "XL"]
    },
    {
        id: 3,
        name: "Arsenal Home Kit 2024/25",
        club: "Arsenal",
        price: 84.99,
        category: "jerseys",
        image: "https://images.unsplash.com/photo-1579952363873-27f3bade9f55?w=400&h=500&fit=crop",
        images: [
            "https://images.unsplash.com/photo-1579952363873-27f3bade9f55?w=600&h=600&fit=crop",
            "https://images.unsplash.com/photo-1529900748604-07564a03e7a6?w=600&h=600&fit=crop",
            "https://images.unsplash.com/photo-1517466787929-bc90951d0974?w=600&h=600&fit=crop"
        ],
        badge: "Trending",
        description: "The Gunners' classic red and white home kit. Engineered for peak performance with sweat-wicking fabric and ergonomic fit.",
        sizes: ["S", "M", "L", "XL", "XXL"]
    },
    {
        id: 4,
        name: "Real Madrid Training Jacket",
        club: "Real Madrid",
        price: 74.99,
        category: "training",
        image: "https://images.unsplash.com/photo-1556906781-9a412961c28c?w=400&h=500&fit=crop",
        images: [
            "https://images.unsplash.com/photo-1556906781-9a412961c28c?w=600&h=600&fit=crop",
            "https://images.unsplash.com/photo-1517466787929-bc90951d0974?w=600&h=600&fit=crop",
            "https://images.unsplash.com/photo-1529900748604-07564a03e7a6?w=600&h=600&fit=crop"
        ],
        badge: null,
        description: "Stay warm and stylish with the Real Madrid training jacket. Water-resistant outer shell with breathable mesh lining.",
        sizes: ["S", "M", "L", "XL"]
    },
    {
        id: 5,
        name: "Barcelona Training Pants",
        club: "Barcelona",
        price: 54.99,
        category: "training",
        image: "https://images.unsplash.com/photo-1518609878373-06d740f60d8b?w=400&h=500&fit=crop",
        images: [
            "https://images.unsplash.com/photo-1518609878373-06d740f60d8b?w=600&h=600&fit=crop",
            "https://images.unsplash.com/photo-1579952363873-27f3bade9f55?w=600&h=600&fit=crop",
            "https://images.unsplash.com/photo-1529900748604-07564a03e7a6?w=600&h=600&fit=crop"
        ],
        badge: null,
        description: "Premium training pants with the Barcelona crest. Elastic waistband with drawcord for adjustable fit.",
        sizes: ["S", "M", "L", "XL", "XXL"]
    },
    {
        id: 6,
        name: "Arsenal Scarf & Beanie Set",
        club: "Arsenal",
        price: 34.99,
        category: "accessories",
        image: "https://images.unsplash.com/photo-1620799140408-edc6dcb6d633?w=400&h=500&fit=crop",
        images: [
            "https://images.unsplash.com/photo-1620799140408-edc6dcb6d633?w=600&h=600&fit=crop",
            "https://images.unsplash.com/photo-1517466787929-bc90951d0974?w=600&h=600&fit=crop",
            "https://images.unsplash.com/photo-1529900748604-07564a03e7a6?w=600&h=600&fit=crop"
        ],
        badge: "Hot",
        description: "Show your support with this premium Arsenal scarf and beanie set. Made from soft acrylic knit for all-day comfort.",
        sizes: ["One Size"]
    },
    {
        id: 7,
        name: "Real Madrid Goalkeeper Kit",
        club: "Real Madrid",
        price: 94.99,
        category: "jerseys",
        image: "https://images.unsplash.com/photo-1508098682722-e99c43a406b2?w=400&h=500&fit=crop",
        images: [
            "https://images.unsplash.com/photo-1508098682722-e99c43a406b2?w=600&h=600&fit=crop",
            "https://images.unsplash.com/photo-1579952363873-27f3bade9f55?w=600&h=600&fit=crop",
            "https://images.unsplash.com/photo-1529900748604-07564a03e7a6?w=600&h=600&fit=crop"
        ],
        badge: "Limited",
        description: "The Real Madrid goalkeeper kit with padded elbows and reinforced shoulders. Designed for maximum protection and mobility.",
        sizes: ["M", "L", "XL"]
    },
    {
        id: 8,
        name: "Barcelona Fan Backpack",
        club: "Barcelona",
        price: 44.99,
        category: "accessories",
        image: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=400&h=500&fit=crop",
        images: [
            "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=600&h=600&fit=crop",
            "https://images.unsplash.com/photo-1517466787929-bc90951d0974?w=600&h=600&fit=crop",
            "https://images.unsplash.com/photo-1529900748604-07564a03e7a6?w=600&h=600&fit=crop"
        ],
        badge: null,
        description: "Durable backpack with Barcelona branding. Multiple compartments including padded laptop sleeve.",
        sizes: ["One Size"]
    }
];

// ===== Cart State =====
let cart = JSON.parse(localStorage.getItem('capanza_cart')) || [];

// ===== DOM Ready =====
document.addEventListener('DOMContentLoaded', function() {
    initLoadingScreen();
    initNavbar();
    initScrollTop();
    updateCartCount();

    const page = document.body.dataset.page;
    if (page === 'home') initHomePage();
    if (page === 'shop') initShopPage();
    if (page === 'product') initProductPage();
    if (page === 'cart') initCartPage();
});

// ===== Loading Screen =====
function initLoadingScreen() {
    const loader = document.querySelector('.loading-screen');
    if (!loader) return;
    setTimeout(() => {
        loader.classList.add('hidden');
    }, 1200);
}

// ===== Navbar =====
function initNavbar() {
    const mobileBtn = document.querySelector('.mobile-menu-btn');
    const navLinks = document.querySelector('.nav-links');
    if (mobileBtn) {
        mobileBtn.addEventListener('click', () => {
            navLinks.classList.toggle('active');
        });
    }
    const currentPage = window.location.pathname.split('/').pop() || 'index.html';
    document.querySelectorAll('.nav-links a').forEach(link => {
        if (link.getAttribute('href') === currentPage) {
            link.classList.add('active');
        }
    });
}

// ===== Scroll to Top =====
function initScrollTop() {
    const scrollBtn = document.querySelector('.scroll-top');
    if (!scrollBtn) return;
    window.addEventListener('scroll', () => {
        if (window.scrollY > 500) {
            scrollBtn.classList.add('visible');
        } else {
            scrollBtn.classList.remove('visible');
        }
    });
    scrollBtn.addEventListener('click', () => {
        window.scrollTo({ top: 0, behavior: 'smooth' });
    });
}

// ===== Cart Functions =====
function updateCartCount() {
    const countEl = document.querySelector('.cart-count');
    if (!countEl) return;
    const totalItems = cart.reduce((sum, item) => sum + item.qty, 0);
    countEl.textContent = totalItems;
    if (totalItems > 0) {
        countEl.classList.add('show');
    } else {
        countEl.classList.remove('show');
    }
}

function addToCart(productId, size, qty) {
    qty = qty || 1;
    const product = products.find(p => p.id === productId);
    if (!product) return;
    const existingItem = cart.find(item => item.id === productId && item.size === size);
    if (existingItem) {
        existingItem.qty += qty;
    } else {
        cart.push({
            id: product.id,
            name: product.name,
            club: product.club,
            price: product.price,
            image: product.image,
            size: size,
            qty: qty
        });
    }
    localStorage.setItem('capanza_cart', JSON.stringify(cart));
    updateCartCount();
    showToast(product.name + ' added to cart!');
}

function removeFromCart(productId, size) {
    cart = cart.filter(item => !(item.id === productId && item.size === size));
    localStorage.setItem('capanza_cart', JSON.stringify(cart));
    updateCartCount();
    if (document.body.dataset.page === 'cart') {
        renderCart();
    }
    showToast('Item removed from cart');
}

function updateCartQty(productId, size, newQty) {
    newQty = parseInt(newQty);
    const item = cart.find(item => item.id === productId && item.size === size);
    if (item) {
        item.qty = Math.max(1, newQty);
        localStorage.setItem('capanza_cart', JSON.stringify(cart));
        updateCartCount();
        if (document.body.dataset.page === 'cart') {
            renderCart();
        }
    }
}

// ===== Toast Notification =====
function showToast(message) {
    let toast = document.querySelector('.toast');
    if (!toast) {
        toast = document.createElement('div');
        toast.className = 'toast';
        toast.innerHTML = '<div class="toast-icon">&#10003;</div><div class="toast-text"></div>';
        document.body.appendChild(toast);
    }
    toast.querySelector('.toast-text').textContent = message;
    toast.classList.add('show');
    setTimeout(() => {
        toast.classList.remove('show');
    }, 3000);
}

// ===== Home Page =====
function initHomePage() {
    renderFeaturedProducts();
    renderTrendingProducts();
}

function renderFeaturedProducts() {
    const container = document.querySelector('.featured-products .products-grid');
    if (!container) return;
    const featured = products.slice(0, 4);
    container.innerHTML = featured.map(product => createProductCard(product)).join('');
    attachProductCardListeners(container);
}

function renderTrendingProducts() {
    const container = document.querySelector('.trending-products .products-grid');
    if (!container) return;
    const trending = products.filter(p => p.badge === 'Trending' || p.badge === 'Hot' || p.badge === 'Bestseller');
    container.innerHTML = trending.map(product => createProductCard(product)).join('');
    attachProductCardListeners(container);
}

function createProductCard(product) {
    var badgeHtml = '';
    if (product.badge) {
        badgeHtml = '<span class="product-badge">' + product.badge + '</span>';
    }
    return '<div class="product-card" data-id="' + product.id + '">' +
        '<div class="product-image">' +
            '<img src="' + product.image + '" alt="' + product.name + '" loading="lazy">' +
            badgeHtml +
        '</div>' +
        '<div class="product-info">' +
            '<div class="product-club">' + product.club + '</div>' +
            '<h3 class="product-name">' + product.name + '</h3>' +
            '<div class="product-price">$' + product.price.toFixed(2) + '</div>' +
            '<div class="product-actions">' +
                '<a href="product.html?id=' + product.id + '" class="btn btn-outline btn-sm btn-full">View Details</a>' +
                '<button class="btn btn-primary btn-sm add-cart-btn" data-id="' + product.id + '">' +
                    '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M6 6h15l-1.5 9h-12z"/><circle cx="9" cy="20" r="1"/><circle cx="18" cy="20" r="1"/><path d="M6 6L5 3H2"/></svg>' +
                '</button>' +
            '</div>' +
        '</div>' +
    '</div>';
}

function attachProductCardListeners(container) {
    container.querySelectorAll('.add-cart-btn').forEach(btn => {
        btn.addEventListener('click', function(e) {
            e.preventDefault();
            e.stopPropagation();
            var productId = parseInt(btn.dataset.id);
            var product = products.find(p => p.id === productId);
            if (product) {
                addToCart(productId, product.sizes[0]);
            }
        });
    });
}

// ===== Shop Page =====
function initShopPage() {
    renderShopProducts('all');
    document.querySelectorAll('.filter-btn').forEach(btn => {
        btn.addEventListener('click', function() {
            document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            renderShopProducts(btn.dataset.filter);
        });
    });
}

function renderShopProducts(filter) {
    const container = document.querySelector('.shop-products .products-grid');
    if (!container) return;
    var filtered = products;
    if (filter !== 'all') {
        if (['jerseys', 'training', 'accessories'].indexOf(filter) !== -1) {
            filtered = products.filter(p => p.category === filter);
        } else {
            filtered = products.filter(p => p.club === filter);
        }
    }
    if (filtered.length === 0) {
        container.innerHTML = '<div style="grid-column: 1 / -1; text-align: center; padding: 60px 20px;"><div style="font-size: 3rem; margin-bottom: 16px;">&#128269;</div><h3 style="font-size: 1.3rem; margin-bottom: 8px;">No products found</h3><p style="color: rgba(255,255,255,0.6);">Try a different filter</p></div>';
        return;
    }
    container.innerHTML = filtered.map(product => createProductCard(product)).join('');
    attachProductCardListeners(container);
}

// ===== Product Detail Page =====
function initProductPage() {
    var params = new URLSearchParams(window.location.search);
    var productId = parseInt(params.get('id'));
    var product = products.find(p => p.id === productId);
    if (!product) {
        var detail = document.querySelector('.product-detail');
        if (detail) {
            detail.innerHTML = '<div style="text-align: center; padding: 80px 20px;"><h2>Product not found</h2><a href="shop.html" class="btn btn-primary" style="margin-top: 20px;">Back to Shop</a></div>';
        }
        return;
    }
    document.title = product.name + ' | Capanza.ps';
    var mainImage = document.querySelector('.gallery-main img');
    var thumbsContainer = document.querySelector('.gallery-thumbs');
    if (mainImage) {
        mainImage.src = product.images[0];
        mainImage.alt = product.name;
    }
    if (thumbsContainer) {
        thumbsContainer.innerHTML = product.images.map(function(img, i) {
            var active = i === 0 ? ' active' : '';
            return '<div class="gallery-thumb' + active + '" data-index="' + i + '"><img src="' + img + '" alt="' + product.name + ' - view ' + (i + 1) + '"></div>';
        }).join('');
        thumbsContainer.querySelectorAll('.gallery-thumb').forEach(function(thumb) {
            thumb.addEventListener('click', function() {
                thumbsContainer.querySelectorAll('.gallery-thumb').forEach(function(t) { t.classList.remove('active'); });
                thumb.classList.add('active');
                if (mainImage) mainImage.src = product.images[parseInt(thumb.dataset.index)];
            });
        });
    }
    var infoContainer = document.querySelector('.product-detail-info');
    if (infoContainer) {
        var sizesHtml = product.sizes.map(function(size, i) {
            var active = i === 0 ? ' active' : '';
            return '<button class="size-option' + active + '" data-size="' + size + '">' + size + '</button>';
        }).join('');
        infoContainer.innerHTML =
            '<span class="product-detail-club">' + product.club + '</span>' +
            '<h1>' + product.name + '</h1>' +
            '<div class="product-detail-price">$' + product.price.toFixed(2) + '</div>' +
            '<p class="product-description">' + product.description + '</p>' +
            '<div class="size-selector"><h4>Select Size</h4><div class="size-options">' + sizesHtml + '</div></div>' +
            '<div class="quantity-selector"><h4>Quantity</h4><button class="qty-btn qty-minus">&#8722;</button><span class="qty-value">1</span><button class="qty-btn qty-plus">+</button></div>' +
            '<button class="btn btn-primary add-to-cart-btn" style="width: 100%; justify-content: center; padding: 16px; font-size: 1.1rem;">' +
                '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M6 6h15l-1.5 9h-12z"/><circle cx="9" cy="20" r="1"/><circle cx="18" cy="20" r="1"/><path d="M6 6L5 3H2"/></svg> Add to Cart' +
            '</button>';
        var selectedSize = product.sizes[0];
        infoContainer.querySelectorAll('.size-option').forEach(function(btn) {
            btn.addEventListener('click', function() {
                infoContainer.querySelectorAll('.size-option').forEach(function(b) { b.classList.remove('active'); });
                btn.classList.add('active');
                selectedSize = btn.dataset.size;
            });
        });
        var qty = 1;
        var qtyValue = infoContainer.querySelector('.qty-value');
        infoContainer.querySelector('.qty-minus').addEventListener('click', function() {
            if (qty > 1) { qty--; qtyValue.textContent = qty; }
        });
        infoContainer.querySelector('.qty-plus').addEventListener('click', function() {
            qty++; qtyValue.textContent = qty;
        });
        infoContainer.querySelector('.add-to-cart-btn').addEventListener('click', function() {
            addToCart(product.id, selectedSize, qty);
        });
    }
}

// ===== Cart Page =====
function initCartPage() {
    renderCart();
}

function renderCart() {
    var container = document.querySelector('.cart-items');
    var summaryContainer = document.querySelector('.cart-summary');
    var emptyContainer = document.querySelector('.empty-cart');
    if (!container) return;
    if (cart.length === 0) {
        container.style.display = 'none';
        if (summaryContainer) summaryContainer.style.display = 'none';
        if (emptyContainer) emptyContainer.style.display = 'block';
        return;
    }
    container.style.display = 'flex';
    if (summaryContainer) summaryContainer.style.display = 'block';
    if (emptyContainer) emptyContainer.style.display = 'none';
    container.innerHTML = cart.map(function(item) {
        return '<div class="cart-item" data-id="' + item.id + '" data-size="' + item.size + '">' +
            '<div class="cart-item-image"><img src="' + item.image + '" alt="' + item.name + '"></div>' +
            '<div class="cart-item-details">' +
                '<h3>' + item.name + '</h3>' +
                '<p>' + item.club + ' | Size: ' + item.size + '</p>' +
                '<div class="quantity-selector" style="margin: 10px 0 0;">' +
                    '<button class="qty-btn cart-qty-minus">&#8722;</button>' +
                    '<span class="qty-value">' + item.qty + '</span>' +
                    '<button class="qty-btn cart-qty-plus">+</button>' +
                '</div>' +
            '</div>' +
            '<div class="cart-item-price">$' + (item.price * item.qty).toFixed(2) + '</div>' +
            '<button class="remove-btn" title="Remove item"><svg viewBox="0 0 24 24"><path d="M18 6L6 18M6 6l12 12"/></svg></button>' +
        '</div>';
    }).join('');
    container.querySelectorAll('.cart-item').forEach(function(item) {
        var id = parseInt(item.dataset.id);
        var size = item.dataset.size;
        item.querySelector('.remove-btn').addEventListener('click', function() {
            removeFromCart(id, size);
        });
        item.querySelector('.cart-qty-minus').addEventListener('click', function() {
            var currentQty = parseInt(item.querySelector('.qty-value').textContent);
            updateCartQty(id, size, currentQty - 1);
        });
        item.querySelector('.cart-qty-plus').addEventListener('click', function() {
            var currentQty = parseInt(item.querySelector('.qty-value').textContent);
            updateCartQty(id, size, currentQty + 1);
        });
    });
    updateCartSummary();
}

function updateCartSummary() {
    var subtotalEl = document.getElementById('subtotal');
    var shippingEl = document.getElementById('shipping');
    var totalEl = document.getElementById('total');
    var subtotal = cart.reduce(function(sum, item) { return sum + (item.price * item.qty); }, 0);
    var shipping = subtotal > 100 ? 0 : 9.99;
    var total = subtotal + shipping;
    if (subtotalEl) subtotalEl.textContent = '$' + subtotal.toFixed(2);
    if (shippingEl) shippingEl.textContent = shipping === 0 ? 'FREE' : '$' + shipping.toFixed(2);
    if (totalEl) totalEl.textContent = '$' + total.toFixed(2);
}
