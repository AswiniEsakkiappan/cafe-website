document.addEventListener('DOMContentLoaded', function() {
    // ---------- COFFEE DATA (INR, UNIQUE IMAGES, 8 ITEMS) ----------
    const allCoffees = [
        { id: 1, name: "Morning Ritual Blend", description: "Smooth, balanced, notes of milk chocolate and toasted nuts.", price: 1360, tag: "HOUSE FAVORITE", rating: 4.5, reviewCount: 248, image: "https://images.unsplash.com/photo-1559056199-641a0ac8b55e?w=500&auto=format" },
        { id: 2, name: "Ethiopia Yirgacheffe", description: "Bright floral, lemon & jasmine. A light roast.", price: 1615, tag: "SEASONAL PICK", rating: 4.8, reviewCount: 167, image: "https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?w=500&auto=format" },
        { id: 3, name: "Night Shift Espresso", description: "Rich, bold, dark chocolate and caramel notes.", price: 1445, tag: "DARK & BOLD", rating: 5.0, reviewCount: 312, image: "https://images.unsplash.com/photo-1512568400610-62da28bc8a13?w=500&auto=format" },
        { id: 4, name: "Monsoon Malabar", description: "Earthy, full-bodied, spicy undertones. Indian specialty.", price: 1700, tag: "INDIA SPECIAL", rating: 4.7, reviewCount: 203, image: "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=500&auto=format" },
        { id: 5, name: "Vanilla Bourbon Infusion", description: "Sweet vanilla, creamy caramel. Aromatic delight.", price: 1530, tag: "FLAVORED", rating: 4.9, reviewCount: 187, image: "https://images.unsplash.com/photo-1485808191679-5f86510681a2?w=500&auto=format" },
        { id: 6, name: "Hazelnut Cream", description: "Nutty, smooth, hint of roasted hazelnut.", price: 1445, tag: "SIGNATURE", rating: 4.6, reviewCount: 256, image: "https://images.unsplash.com/photo-1517705008128-361805f42e86?w=500&auto=format" },
        { id: 7, name: "French Roast", description: "Smoky, intense, low acidity & velvety.", price: 1530, tag: "BOLD", rating: 4.8, reviewCount: 312, image: "https://images.pexels.com/photos/312418/pexels-photo-312418.jpeg?w=500&auto=compress" },
        { id: 8, name: "Organic Decaf (Swiss Water)", description: "Full flavour, no caffeine. Rich & smooth.", price: 1360, tag: "DECAF", rating: 4.5, reviewCount: 134, image: "https://images.unsplash.com/photo-1580933073521-dc49ac0d4e6a?w=500&auto=format" }
    ];

    // State
    let visibleCount = 3;          // start with 3 coffees
    let cart = [];

    // ---------- DOM Elements ----------
    const productGrid = document.getElementById('productGrid');
    const seeAllBtn = document.getElementById('seeAllBtn');
    const orderAheadBtn = document.getElementById('orderAheadBtn');
    const cartCountSpan = document.getElementById('cartCount');
    const checkoutModal = new bootstrap.Modal(document.getElementById('checkoutModal'));
    const cartItemsList = document.getElementById('cartItemsList');
    const orderForm = document.getElementById('orderForm');
    const contactForm = document.getElementById('contactForm');
    const subscribeBtn = document.getElementById('subscribeBtn');

    // ---------- Render Products (only visibleCount) ----------
    function renderProducts() {
        if (!productGrid) return;
        const productsToShow = allCoffees.slice(0, visibleCount);
        productGrid.innerHTML = productsToShow.map(p => `
            <div class="product-card">
                <div class="product-img"><img src="${p.image}" alt="${p.name}" loading="lazy"></div>
                <div class="product-info">
                    <div class="product-tag">${p.tag}</div>
                    <h3 class="product-title">${p.name}</h3>
                    <p class="product-desc">${p.description}</p>
                    <div class="product-footer">
                        <div class="product-price">₹${p.price} / bag</div>
                        <button class="add-to-cart btn btn-primary" data-id="${p.id}" data-name="${p.name}" data-price="${p.price}"><i class="fas fa-cart-plus"></i> Add</button>
                    </div>
                    <div class="rating mt-2">${renderStars(p.rating)} <span class="review-count">(${p.reviewCount})</span></div>
                </div>
            </div>
        `).join('');

        // Attach add-to-cart events
        document.querySelectorAll('.add-to-cart').forEach(btn => {
            btn.addEventListener('click', (e) => {
                const id = parseInt(btn.dataset.id);
                const name = btn.dataset.name;
                const price = parseInt(btn.dataset.price);
                addToCart(id, name, price);
            });
        });
    }

    // Helper: star rating
    function renderStars(rating) {
        const full = Math.floor(rating);
        const half = rating % 1 >= 0.5;
        let stars = '';
        for (let i = 0; i < full; i++) stars += '<i class="fas fa-star"></i>';
        if (half) stars += '<i class="fas fa-star-half-alt"></i>';
        for (let i = stars.length / 21; i < 5; i++) stars += '<i class="far fa-star"></i>';
        return stars;
    }

    // ---------- Cart Functions ----------
    function addToCart(id, name, price) {
        const existing = cart.find(item => item.id === id);
        if (existing) existing.qty++;
        else cart.push({ id, name, price, qty: 1 });
        updateCartUI();
        showToast(`${name} added to cart!`);
    }

    function updateCartUI() {
        const totalItems = cart.reduce((sum, i) => sum + i.qty, 0);
        if (cartCountSpan) cartCountSpan.innerText = totalItems;
        localStorage.setItem('coffeeCart', JSON.stringify(cart));
    }

    function showToast(msg) {
        const toastDiv = document.createElement('div');
        toastDiv.className = 'position-fixed bottom-0 end-0 p-3';
        toastDiv.style.zIndex = '1100';
        toastDiv.innerHTML = `<div class="toast show align-items-center text-white bg-dark border-0" role="alert"><div class="d-flex"><div class="toast-body">${msg}</div><button type="button" class="btn-close btn-close-white me-2 m-auto" data-bs-dismiss="toast"></button></div></div>`;
        document.body.appendChild(toastDiv);
        setTimeout(() => toastDiv.remove(), 2000);
    }

    // Load cart from localStorage
    const savedCart = localStorage.getItem('coffeeCart');
    if (savedCart) {
        cart = JSON.parse(savedCart);
        updateCartUI();
    }

    // ---------- "See All" Button ----------
    if (seeAllBtn) {
        seeAllBtn.addEventListener('click', () => {
            if (visibleCount === allCoffees.length) return;
            visibleCount = allCoffees.length;
            renderProducts();
            seeAllBtn.style.display = 'none';
        });
    }

    // ---------- Order Ahead Modal ----------
    function displayCartInModal() {
        if (!cartItemsList) return;
        if (cart.length === 0) {
            cartItemsList.innerHTML = '<p class="text-center">Your cart is empty.</p>';
            return;
        }
        let html = '<ul class="list-group">';
        cart.forEach(item => {
            html += `<li class="list-group-item d-flex justify-content-between align-items-center">
                        ${item.name} x ${item.qty}
                        <span>₹${item.price * item.qty}</span>
                     </li>`;
        });
        const total = cart.reduce((sum, i) => sum + (i.price * i.qty), 0);
        html += `<li class="list-group-item fw-bold d-flex justify-content-between">Total: <span>₹${total}</span></li></ul>`;
        cartItemsList.innerHTML = html;
    }

    if (orderAheadBtn) {
        orderAheadBtn.addEventListener('click', (e) => {
            e.preventDefault();
            if (cart.length === 0) {
                alert('Your cart is empty. Add some coffee first!');
                return;
            }
            displayCartInModal();
            checkoutModal.show();
        });
    }

    // Handle order submission
    if (orderForm) {
        orderForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const name = document.getElementById('customerName')?.value.trim();
            const email = document.getElementById('customerEmail')?.value.trim();
            const pickup = document.getElementById('pickupTime')?.value.trim() || 'as soon as possible';
            if (!name || !email) {
                document.getElementById('orderFeedback').innerHTML = '<span class="text-danger">Please fill name and email.</span>';
                return;
            }
            const total = cart.reduce((sum, i) => sum + (i.price * i.qty), 0);
            // Simulate order placement
            document.getElementById('orderFeedback').innerHTML = `<span class="text-success">Thank you ${name}! Your order (₹${total}) will be ready for pickup ${pickup}. We'll email you at ${email}.</span>`;
            // Clear cart
            cart = [];
            updateCartUI();
            localStorage.removeItem('coffeeCart');
            setTimeout(() => {
                checkoutModal.hide();
                orderForm.reset();
                document.getElementById('orderFeedback').innerHTML = '';
            }, 2000);
        });
    }

    // ---------- Contact Form (simulated) ----------
    if (contactForm) {
        contactForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const name = document.getElementById('contactName')?.value;
            document.getElementById('contactFeedback').innerHTML = `<span class="text-success">Thanks ${name}, we'll get back to you soon!</span>`;
            contactForm.reset();
            setTimeout(() => document.getElementById('contactFeedback').innerHTML = '', 3000);
        });
    }

    // ---------- Newsletter Subscription (simulated) ----------
    if (subscribeBtn) {
        subscribeBtn.addEventListener('click', () => {
            const email = document.getElementById('newsletterEmail')?.value.trim();
            if (!email || !email.includes('@')) {
                document.getElementById('newsletterFeedback').innerHTML = '<span class="text-danger">Please enter a valid email.</span>';
                return;
            }
            document.getElementById('newsletterFeedback').innerHTML = '<span class="text-success">Subscribed! 🎉</span>';
            document.getElementById('newsletterEmail').value = '';
            setTimeout(() => document.getElementById('newsletterFeedback').innerHTML = '', 3000);
        });
    }

    // ---------- Mobile Menu Toggle ----------
    const menuToggle = document.getElementById('menu-toggle');
    const navbar = document.getElementById('navbar');
    if (menuToggle) {
        menuToggle.addEventListener('click', () => {
            navbar.classList.toggle('show');
        });
    }

    // Close mobile menu when clicking a link
    document.querySelectorAll('nav a').forEach(link => {
        link.addEventListener('click', () => {
            navbar.classList.remove('show');
        });
    });

    // Smooth scrolling for anchor links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            const targetId = this.getAttribute('href');
            if (targetId === '#') return;
            const target = document.querySelector(targetId);
            if (target) {
                e.preventDefault();
                target.scrollIntoView({ behavior: 'smooth', block: 'start' });
            }
        });
    });

    // Header scroll effect
    window.addEventListener('scroll', () => {
        const header = document.querySelector('header');
        if (window.scrollY > 100) {
            header.style.padding = '10px 0';
            header.style.boxShadow = '0 4px 12px rgba(0,0,0,0.15)';
        } else {
            header.style.padding = '15px 0';
            header.style.boxShadow = '0 4px 12px rgba(0,0,0,0.1)';
        }
    });

    // Initial render
    renderProducts();
});