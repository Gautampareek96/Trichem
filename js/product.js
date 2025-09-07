console.log("JS loaded");

document.addEventListener("DOMContentLoaded", function () {
    const tabs = document.querySelectorAll(".product-tabs .tab");
    const productCards = document.querySelectorAll(".product-card");

    // TAB FUNCTIONALITY
    tabs.forEach(tab => {
        tab.addEventListener("click", function () {
            tabs.forEach(t => t.classList.remove("active"));
            this.classList.add("active");

            const category = this.getAttribute("data-category");

            productCards.forEach(card => {
                card.style.display = (card.getAttribute("data-category") === category) ? "flex" : "none";
            });
        });
    });

    // Show first category by default
    const firstCategory = tabs[0].getAttribute("data-category");
    productCards.forEach(card => {
        card.style.display = (card.getAttribute("data-category") === firstCategory) ? "flex" : "none";
    });

    // PRODUCT CLICK FUNCTIONALITY
    const products = document.querySelectorAll(".product");
    products.forEach(product => {
        product.addEventListener("click", function () {
            const productSlug = this.getAttribute("data-product");
            console.log("Clicked product:", productSlug);
            window.location.href = `products-detail-html/${productSlug}.html`;
        });
    });
});

