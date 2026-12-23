
document.addEventListener("DOMContentLoaded", () => {

    // Current year

    const year = document.getElementById("current-year");

    if (year) {
        year.textContent = new Date().getFullYear();
    }

    // Safe HTML escaping

    function escapeHTML(value) {
        return String(value ?? "").replace(/[&<>"']/g, char => ({
            "&": "&amp;",
            "<": "&lt;",
            ">": "&gt;",
            '"': "&quot;",
            "'": "&#39;"
        })[char]);
    }

    // Cart storage

    const CART_KEY = "fbg_cart";

    function getCart() {
        try {
            const cart = JSON.parse(localStorage.getItem(CART_KEY) || "[]");
            return Array.isArray(cart) ? cart : [];
        } catch {
            return [];
        }
    }

    function saveCart(cart) {
        localStorage.setItem(CART_KEY, JSON.stringify(cart));
        updateCartCount();
    }

    function updateCartCount() {
        const count = getCart().reduce(
            (total, item) => total + Number(item.quantity || 0),
            0
        );

        document.querySelectorAll("#cart-count").forEach(element => {
            element.textContent = count;
        });
    }

    // Add product to cart

    function addToCart(productId) {

        const product = products.find(
            item => String(item.id) === String(productId)
        );

        if (!product) return;

        const cart = getCart();

        const existing = cart.find(
            item => String(item.id) === String(productId)
        );

        if (existing) {
            existing.quantity = Math.min(99, existing.quantity + 1);
        } else {
            cart.push({
                id: product.id,
                name: product.name,
                price: Number(product.price),
                quantity: 1,
                unit: product.unit,
                image: product.image
            });
        }

        saveCart(cart);

        alert(product.name + " added to your cart!");
    }

    // Render homepage categories

    const categoryContainer = document.getElementById("category-container");

    if (categoryContainer) {

        categoryContainer.innerHTML = categories.map(category => `
            <a href="shop.html?category=${encodeURIComponent(category.id)}"
               class="category-card">

                <span class="category-icon">${escapeHTML(category.icon)}</span>

                <h3>${escapeHTML(category.name)}</h3>

            </a>
        `).join("");

    }

    // Render featured products

    const featuredContainer = document.getElementById("featured-products");

    if (featuredContainer) {

        featuredContainer.innerHTML = products.slice(0, 8).map(product => `
            <article class="product-card">

                <a href="product.html?id=${encodeURIComponent(product.id)}">

                    <img
                        src="${escapeHTML(product.image)}"
                        alt="${escapeHTML(product.name)}"
                        loading="lazy"
                    >

                </a>

                <div class="product-info">

                    <span class="product-category">
                        ${escapeHTML(product.category)}
                    </span>

                    <h3>${escapeHTML(product.name)}</h3>

                    <p class="product-price">
                        ₹${Number(product.price).toFixed(2)}
                        / ${escapeHTML(product.unit)}
                    </p>

                    <div class="product-actions">

                        <button
                            class="add-cart"
                            data-add="${escapeHTML(product.id)}"
                        >
                            Add to Cart
                        </button>

                        <button
                            class="add-wishlist"
                            data-wishlist="${escapeHTML(product.id)}"
                        >
                            ♡ Wishlist
                        </button>

                    </div>

                </div>

            </article>
        `).join("");

    }

    // Delegated product button events

    document.addEventListener("click", event => {

        const cartButton = event.target.closest("[data-add]");

        if (cartButton) {
            addToCart(cartButton.dataset.add);
        }

        const wishlistButton = event.target.closest("[data-wishlist]");

        if (wishlistButton) {

            const id = String(wishlistButton.dataset.wishlist);

            let wishlist = [];

            try {
                wishlist = JSON.parse(
                    localStorage.getItem("fbg_wishlist") || "[]"
                );
            } catch {
                wishlist = [];
            }

            if (!Array.isArray(wishlist)) wishlist = [];

            if (wishlist.includes(id)) {

                wishlist = wishlist.filter(item => item !== id);

                wishlistButton.textContent = "♡ Wishlist";

            } else {

                wishlist.push(id);

                wishlistButton.textContent = "♥ Saved";

            }

            localStorage.setItem(
                "fbg_wishlist",
                JSON.stringify(wishlist)
            );

        }

    });

    // Homepage search

    const searchForm = document.getElementById("main-search");

    if (searchForm) {

        searchForm.addEventListener("submit", event => {

            event.preventDefault();

            const query = document
                .getElementById("search-input")
                .value.trim();

            location.href = "shop.html?search=" + encodeURIComponent(query);

        });

    }

    // Newsletter demonstration

    const newsletterForm = document.getElementById("newsletter-form");

    if (newsletterForm) {

        newsletterForm.addEventListener("submit", event => {

            event.preventDefault();

            const email = document
                .getElementById("newsletter-email")
                .value.trim();

            const message = document.getElementById("newsletter-message");

            message.textContent =
                "Thank you for subscribing! Newsletter delivery requires a connected email service.";

            newsletterForm.reset();

        });

    }

    // Initialize cart counter

    updateCartCount();

});
