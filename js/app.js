
/* ============================================
   MOTOS - JAVASCRIPT COMPLETO
   ============================================ */

// ============================================
// 1. DATOS DE PRODUCTOS
// ============================================
const MARCAS = ["Nolan","Shark","AGV","Edge","Shoei","Yamaha","Honda","Kawasaki","Suzuki"];
const CATEGORIAS = ["Casco","Repuesto","Accesorio","Indumentaria","Mantenimiento"];
const IMAGES = [
    "https://images.unsplash.com/photo-1541599540903-216a46f0cf8b?w=400&h=400&fit=crop",
    "https://images.unsplash.com/photo-1558981285-6f0c94958bb6?w=400&h=400&fit=crop",
    "https://images.unsplash.com/photo-1503376780353-7e6692767b70?w=400&h=400&fit=crop",
    "https://images.unsplash.com/photo-1541599540903-216a46f0cf8b?w=400&h=400&fit=crop",
    "https://images.unsplash.com/photo-1558981285-6f0c94958bb6?w=400&h=400&fit=crop",
    "https://images.unsplash.com/photo-1503376780353-7e6692767b70?w=400&h=400&fit=crop"
];

const ALL_PRODUCTS = [];
let idCounter = 1;

for (let i = 0; i < 32; i++) {
    let cat = CATEGORIAS[i % CATEGORIAS.length];
    let brand = MARCAS[i % MARCAS.length];
    let priceBase = cat === "Casco" ? 800000 : (cat === "Repuesto" ? 150000 : (cat === "Indumentaria" ? 250000 : 50000));
    let price = priceBase + Math.floor(Math.random() * 400000);
    let name = "";
    let sizes = null;
    
    if (cat === "Casco") { 
        name = brand + " Racing Ultra " + (i + 1); 
        sizes = ["S","M","L","XL","XXL"]; 
    } else if (cat === "Repuesto") { 
        name = "Filtro/Pastillas " + brand + " Pro"; 
    } else if (cat === "Indumentaria") { 
        name = "Chaqueta " + brand + " Moto"; 
        sizes = ["S","M","L","XL"]; 
    } else if (cat === "Mantenimiento") { 
        name = "Aceite " + brand + " 4T"; 
    } else { 
        name = "Guantes " + brand + " X" + i; 
        sizes = ["M","L","XL"]; 
    }

    ALL_PRODUCTS.push({
        id: idCounter++,
        category: cat,
        brand: brand,
        name: name,
        price: price,
        sizes: sizes,
        year: 2020 + (i % 5),
        desc: "El " + name + " de " + brand + " es la mejor opción para tu moto. Calidad y rendimiento garantizados.",
        images: [IMAGES[i % 6], IMAGES[(i+1) % 6], IMAGES[(i+2) % 6]],
        rating: (4 + Math.random()).toFixed(1),
        reviews: Math.floor(Math.random() * 500) + 10
    });
}

// ============================================
// 2. ESTADO DE LA APLICACIÓN
// ============================================
let currentCategory = "Todos";
let currentProduct = null;
let selectedSize = null;
let cart = [];
let currentView = 'home';

// ============================================
// 3. FUNCIONES DE CARRITO
// ============================================
function loadCart() {
    try {
        const s = localStorage.getItem("motos_cart");
        if (s) cart = JSON.parse(s);
        updateCartCount();
    } catch(e) { console.warn("Error loading cart:", e); }
}

function saveCart() {
    try {
        localStorage.setItem("motos_cart", JSON.stringify(cart));
    } catch(e) { console.warn("Error saving cart:", e); }
}

function updateCartCount() {
    const total = cart.reduce((s, item) => s + item.quantity, 0);
    const badge = document.getElementById("cart-count");
    if (badge) badge.textContent = total;
}

function formatPrice(num) {
    return new Intl.NumberFormat("es-CO").format(num);
}

// ============================================
// 4. NAVEGACIÓN
// ============================================
function navigate(view) {
    document.querySelectorAll(".view-section").forEach(el => el.classList.add("hidden"));
    window.scrollTo({ top: 0, behavior: "smooth" });
    
    const mobileMenu = document.getElementById("mobile-menu");
    if (mobileMenu) mobileMenu.classList.remove("open");

    const targets = {
        home: "view-home",
        catalog: "view-catalog",
        product: "view-product",
        cart: "view-cart",
        checkout: "view-checkout",
        stores: "view-stores",
        about: "view-about",
        contact: "view-contact"
    };

    const target = document.getElementById(targets[view]);
    if (target) {
        target.classList.remove("hidden");
        currentView = view;
    }

    // Actualizar navegación activa
    document.querySelectorAll(".nav-link").forEach(link => link.classList.remove("active"));
    const navMap = { home: 0, catalog: 1, stores: 3, about: 4, contact: 5 };
    const navLinks = document.querySelectorAll(".desktop-nav .nav-link");
    if (navMap[view] !== undefined && navLinks[navMap[view]]) {
        navLinks[navMap[view]].classList.add("active");
    }

    // Renderizar vistas específicas
    if (view === "cart") renderCartView();
    if (view === "checkout") renderCheckoutView();
}

// ============================================
// 5. TEMA (Claro / Oscuro)
// ============================================
function toggleTheme() {
    const html = document.documentElement;
    const current = html.getAttribute("data-theme");
    const newTheme = current === "dark" ? "light" : "dark";
    html.setAttribute("data-theme", newTheme);
    localStorage.setItem("motos_theme", newTheme);
    
    const icon = document.getElementById("theme-icon");
    if (icon) {
        icon.className = newTheme === "dark" ? "fa-solid fa-sun" : "fa-solid fa-moon";
    }
}

function loadTheme() {
    const saved = localStorage.getItem("motos_theme");
    if (saved) {
        document.documentElement.setAttribute("data-theme", saved);
        const icon = document.getElementById("theme-icon");
        if (icon) {
            icon.className = saved === "dark" ? "fa-solid fa-sun" : "fa-solid fa-moon";
        }
    }
}

// ============================================
// 6. MENÚ MÓVIL
// ============================================
function toggleMobileMenu() {
    const menu = document.getElementById("mobile-menu");
    if (menu) menu.classList.toggle("open");
}

// ============================================
// 7. PRODUCTOS DESTACADOS (HOME)
// ============================================
function renderFeatured() {
    const grid = document.getElementById("featured-grid");
    if (!grid) return;
    
    const featured = ALL_PRODUCTS.slice(0, 8);
    grid.innerHTML = featured.map(p => `
        <div class="product-card" onclick="openProduct(${p.id})">
            <div class="product-card-img">
                <img src="${p.images[0]}" alt="${p.name}" loading="lazy">
            </div>
            <div class="product-card-body">
                <span class="product-card-cat">${p.category}</span>
                <span class="product-card-name">${p.name}</span>
                <span class="product-card-brand">${p.brand}</span>
                <span class="product-card-price">$ ${formatPrice(p.price)}</span>
            </div>
        </div>
    `).join("");
}

// ============================================
// 8. CATÁLOGO - FILTROS Y RENDERIZADO
// ============================================
function renderBrandFilters() {
    const container = document.getElementById("brand-filters");
    if (!container) return;
    
    let html = `<label><input type="radio" name="brand-filter" value="Todos" checked onchange="filterCatalogByBrand(this.value)"><span>Todos</span></label>`;
    MARCAS.forEach(b => {
        html += `<label><input type="radio" name="brand-filter" value="${b}" onchange="filterCatalogByBrand(this.value)"><span>${b}</span></label>`;
    });
    container.innerHTML = html;
}

let currentBrand = "Todos";

function filterCatalog(category) {
    currentCategory = category;
    // Actualizar radio de categoría
    document.querySelectorAll('input[name="cat-filter"]').forEach(r => {
        if (r.value === category) r.checked = true;
    });
    renderCatalog();
}

function filterCatalogByBrand(brand) {
    currentBrand = brand;
    renderCatalog();
}

function renderCatalog() {
    const grid = document.getElementById("catalog-grid");
    const count = document.getElementById("product-count");
    if (!grid) return;

    let filtered = ALL_PRODUCTS;
    if (currentCategory !== "Todos") {
        filtered = filtered.filter(p => p.category === currentCategory);
    }
    if (currentBrand !== "Todos") {
        filtered = filtered.filter(p => p.brand === currentBrand);
    }

    // Aplicar filtro de precio si existe
    const min = parseInt(document.getElementById("price-min")?.value) || 0;
    const max = parseInt(document.getElementById("price-max")?.value) || Infinity;
    filtered = filtered.filter(p => p.price >= min && p.price <= max);

    if (count) count.textContent = filtered.length;

    if (filtered.length === 0) {
        grid.innerHTML = `<div class="empty-state"><i class="fa-solid fa-box-open"></i><p>No se encontraron productos.</p></div>`;
        return;
    }

    grid.innerHTML = filtered.map(p => `
        <div class="product-list-item" onclick="openProduct(${p.id})">
            <div class="product-list-img">
                <img src="${p.images[0]}" alt="${p.name}" loading="lazy">
            </div>
            <div class="product-list-info">
                <span class="cat">${p.category}</span>
                <h3>${p.name}</h3>
                <span class="brand">${p.brand} | ${p.year}</span>
                <div class="price">$ ${formatPrice(p.price)}</div>
            </div>
            <div style="display:flex; gap:0.5rem; flex-wrap:wrap; justify-content:center;">
                <span style="color:var(--color-success); font-size:0.65rem; font-weight:700;"><i class="fa-solid fa-truck-fast"></i> Gratis</span>
                <button onclick="event.stopPropagation(); openProduct(${p.id})" class="btn btn-sm btn-outline">Ver</button>
            </div>
        </div>
    `).join("");
}

function applyPriceFilter() {
    renderCatalog();
}

// ============================================
// 9. BÚSQUEDA HERO (Home)
// ============================================
function handleHeroSearch(e) {
    e.preventDefault();
    const brand = document.getElementById("search-brand").value;
    const year = document.getElementById("search-year").value;
    const type = document.getElementById("search-type").value;

    navigate("catalog");

    setTimeout(() => {
        // Aplicar filtros según la búsqueda
        if (type) {
            document.querySelectorAll('input[name="cat-filter"]').forEach(r => {
                if (r.value === type) r.checked = true;
            });
            currentCategory = type;
        } else {
            document.querySelectorAll('input[name="cat-filter"]').forEach(r => {
                if (r.value === "Todos") r.checked = true;
            });
            currentCategory = "Todos";
        }

        if (brand) {
            document.querySelectorAll('input[name="brand-filter"]').forEach(r => {
                if (r.value === brand) r.checked = true;
            });
            currentBrand = brand;
        } else {
            document.querySelectorAll('input[name="brand-filter"]').forEach(r => {
                if (r.value === "Todos") r.checked = true;
            });
            currentBrand = "Todos";
        }

        renderCatalog();

        // Mostrar mensaje de búsqueda
        let msg = "Mostrando resultados";
        if (brand) msg += ` para ${brand}`;
        if (type) msg += ` en ${type}`;
        if (year) msg += ` (${year})`;
        showAlert("🔍 Búsqueda", msg, "fa-search", "text-motos-accent");
    }, 100);
}

// ============================================
// 10. DETALLE DEL PRODUCTO
// ============================================
function openProduct(id) {
    currentProduct = ALL_PRODUCTS.find(p => p.id === id);
    if (!currentProduct) return;
    selectedSize = null;
    
    const w = document.getElementById("size-warning");
    if (w) w.style.display = "none";

    document.getElementById("product-breadcrumb-cat").textContent = currentProduct.category;
    document.getElementById("product-detail-cat").textContent = currentProduct.category + " | " + currentProduct.brand;
    document.getElementById("product-detail-name").textContent = currentProduct.name;
    document.getElementById("product-detail-brand").textContent = currentProduct.brand;
    document.getElementById("product-detail-price").textContent = formatPrice(currentProduct.price);
    document.getElementById("product-detail-desc").textContent = currentProduct.desc;
    document.getElementById("product-detail-rating").textContent = "★".repeat(Math.floor(currentProduct.rating)) + "☆".repeat(5 - Math.floor(currentProduct.rating));
    document.getElementById("product-detail-reviews").textContent = currentProduct.reviews;

    const img = document.getElementById("product-detail-img");
    if (img) {
        img.src = currentProduct.images[0];
        img.alt = currentProduct.name;
    }

    // Thumbnails
    const thumbs = document.getElementById("product-thumbnails");
    if (thumbs) {
        thumbs.innerHTML = currentProduct.images.map(im => `
            <div style="width:60px; height:60px; background:#fff; border:2px solid var(--color-border); border-radius:var(--radius-md); cursor:pointer; overflow:hidden; padding:0.25rem;" 
                 onclick="document.getElementById('product-detail-img').src='${im}'">
                <img src="${im}" alt="Vista" style="width:100%; height:100%; object-fit:contain;">
            </div>
        `).join("");
    }

    // Sizes
    const sDiv = document.getElementById("sizes-container");
    const sGrid = document.getElementById("product-sizes");
    if (currentProduct.sizes && sDiv && sGrid) {
        sDiv.style.display = "block";
        sGrid.innerHTML = currentProduct.sizes.map(s => `
            <button onclick="selectSize(this, '${s}')" class="size-btn" 
                    style="border:1px solid var(--color-border); background:var(--color-bg); color:var(--color-text); padding:0.3rem 0.8rem; border-radius:var(--radius-md); font-weight:700; cursor:pointer; transition:all var(--transition);">
                ${s}
            </button>
        `).join("");
    } else if (sDiv) {
        sDiv.style.display = "none";
    }

    navigate("product");
}

function selectSize(btn, size) {
    selectedSize = size;
    document.querySelectorAll(".size-btn").forEach(b => {
        b.style.background = "var(--color-bg)";
        b.style.color = "var(--color-text)";
        b.style.borderColor = "var(--color-border)";
    });
    if (btn) {
        btn.style.background = "var(--color-accent)";
        btn.style.color = "#fff";
        btn.style.borderColor = "var(--color-accent)";
    }
    const w = document.getElementById("size-warning");
    if (w) w.style.display = "none";
}

function addDetailToCart() {
    if (!currentProduct) return;
    
    if (currentProduct.sizes && !selectedSize) {
        const w = document.getElementById("size-warning");
        if (w) {
            w.style.display = "block";
            const sc = w.closest("#sizes-container");
            if (sc) {
                sc.style.animation = "none";
                setTimeout(() => sc.style.animation = "fadeIn 0.3s ease", 10);
            }
        }
        return;
    }

    const existing = cart.find(item => item.id === currentProduct.id && item.cartSize === selectedSize);
    if (existing) {
        existing.quantity += 1;
    } else {
        cart.push({
            ...currentProduct,
            cartSize: selectedSize,
            cartId: Date.now(),
            quantity: 1
        });
    }
    saveCart();
    updateCartCount();
    showAlert("✅ Añadido!", currentProduct.name + " agregado al carrito.", "fa-circle-check", "text-green-500");
}

// ============================================
// 11. CARRITO - VISTA
// ============================================
function renderCartView() {
    const container = document.getElementById("cart-items-container");
    if (!container) return;

    if (cart.length === 0) {
        container.innerHTML = `
            <div class="empty-state">
                <i class="fa-solid fa-bag-shopping"></i>
                <h3 style="font-weight:700; margin:0.5rem 0;">Tu carrito está vacío</h3>
                <p class="text-muted" style="font-size:0.85rem;">¡Agrega productos!</p>
                <button onclick="navigate('catalog')" class="btn btn-primary mt-2">Ir al Catálogo</button>
            </div>
        `;
        document.getElementById("cart-subtotal").textContent = "$ 0";
        document.getElementById("cart-total").textContent = "$ 0";
        return;
    }

    let total = 0;
    let html = '<div style="display:flex; flex-direction:column; gap:0.5rem;">';
    cart.forEach((item, index) => {
        const sub = item.price * item.quantity;
        total += sub;
        const sizeTag = item.cartSize ? `<span style="font-size:0.65rem; color:var(--color-accent); font-weight:700;">Talla: ${item.cartSize}</span>` : "";
        html += `
            <div class="cart-item">
                <img src="${item.images[0]}" alt="${item.name}" loading="lazy">
                <div class="cart-item-info">
                    <h4>${item.name}</h4>
                    <span style="font-size:0.7rem; color:var(--color-text-muted);">${item.brand}</span>
                    ${sizeTag}
                    <div class="price">$ ${formatPrice(item.price)} c/u</div>
                </div>
                <div class="cart-item-qty">
                    <button onclick="updateCartQuantity(${index}, -1)">-</button>
                    <span style="min-width:24px; text-align:center; font-weight:700;">${item.quantity}</span>
                    <button onclick="updateCartQuantity(${index}, 1)">+</button>
                </div>
                <span style="font-weight:700; color:var(--color-accent); min-width:80px; text-align:right;">$ ${formatPrice(sub)}</span>
                <button class="cart-item-remove" onclick="removeFromCart(${index})"><i class="fa-solid fa-trash"></i></button>
            </div>
        `;
    });
    html += '</div>';
    container.innerHTML = html;

    document.getElementById("cart-subtotal").textContent = "$ " + formatPrice(total);
    document.getElementById("cart-total").textContent = "$ " + formatPrice(total);
}

function updateCartQuantity(index, change) {
    if (!cart[index]) return;
    if (cart[index].quantity + change > 0) {
        cart[index].quantity += change;
    } else {
        cart.splice(index, 1);
    }
    saveCart();
    updateCartCount();
    renderCartView();
}

function removeFromCart(index) {
    const item = cart[index];
    cart.splice(index, 1);
    saveCart();
    updateCartCount();
    renderCartView();
    showAlert("Eliminado", (item ? item.name : "Producto") + " eliminado.", "fa-trash-can", "text-red-500");
}

// ============================================
// 12. CHECKOUT
// ============================================
function renderCheckoutView() {
    const summary = document.getElementById("checkout-order-summary");
    if (!summary) return;

    let total = 0;
    let html = "";
    cart.forEach(item => {
        const sub = item.price * item.quantity;
        total += sub;
        const sizeTag = item.cartSize ? ` | Talla: ${item.cartSize}` : "";
        html += `
            <div style="display:flex; align-items:center; gap:0.5rem; padding-bottom:0.4rem; border-bottom:1px solid var(--color-border);">
                <img src="${item.images[0]}" style="width:36px; height:36px; object-fit:contain; background:#fff; border-radius:var(--radius-sm); padding:0.15rem;">
                <div style="flex:1; min-width:0;">
                    <p style="font-size:0.75rem; font-weight:700; white-space:nowrap; overflow:hidden; text-overflow:ellipsis;">${item.name}</p>
                    <p style="font-size:0.6rem; color:var(--color-text-muted);">Cant: ${item.quantity}${sizeTag}</p>
                </div>
                <span style="font-weight:700; color:var(--color-accent); font-size:0.8rem;">$ ${formatPrice(sub)}</span>
            </div>
        `;
    });
    summary.innerHTML = html;

    document.getElementById("checkout-subtotal").textContent = "$ " + formatPrice(total);
    document.getElementById("checkout-total").textContent = "$ " + formatPrice(total);

    document.getElementById("payment-form").style.display = "block";
    document.getElementById("checkout-success").style.display = "none";
    const btn = document.getElementById("btn-submit-payment");
    if (btn) {
        btn.disabled = false;
        btn.innerHTML = '<i class="fa-solid fa-check-circle"></i> Confirmar Pedido';
    }
}

function processOrder(e) {
    e.preventDefault();

    if (cart.length === 0) {
        showAlert("Error", "Tu carrito está vacío.", "fa-circle-exclamation", "text-red-500");
        return;
    }

    const name = document.getElementById("delivery-name")?.value;
    const phone = document.getElementById("delivery-phone")?.value;
    const address = document.getElementById("delivery-address")?.value;

    if (!name || !phone || !address) {
        showAlert("Campos requeridos", "Completa nombre, teléfono y dirección.", "fa-circle-exclamation", "text-yellow-500");
        return;
    }

    const btn = document.getElementById("btn-submit-payment");
    if (btn) {
        btn.disabled = true;
        btn.innerHTML = '<i class="fa-solid fa-spinner fa-spin"></i> Procesando...';
    }

    setTimeout(() => {
        const txId = "MOTOS-" + Date.now().toString(36).toUpperCase() + "-" + Math.random().toString(36).substr(2, 4).toUpperCase();
        document.getElementById("payment-form").style.display = "none";
        document.getElementById("checkout-success").style.display = "block";
        document.getElementById("tx-id").textContent = txId;
        
        cart = [];
        saveCart();
        updateCartCount();
        window.scrollTo({ top: 0, behavior: "smooth" });
        showAlert("¡Pedido Confirmado!", "Te contactaremos al " + phone + " para coordinar la entrega.", "fa-truck", "text-green-500");
    }, 1500);
}

// ============================================
// 13. ALERTAS
// ============================================
function showAlert(title, desc, icon, colorClass) {
    const alertBox = document.getElementById("custom-alert");
    if (!alertBox) return;

    const iconEl = document.getElementById("alert-icon");
    if (iconEl) {
        iconEl.className = "fa-solid " + icon + " " + (colorClass || "text-green-500");
        iconEl.style.fontSize = "1.2rem";
    }
    document.getElementById("alert-title").textContent = title;
    document.getElementById("alert-desc").textContent = desc;

    alertBox.classList.add("show");
    clearTimeout(alertBox._timeout);
    alertBox._timeout = setTimeout(() => alertBox.classList.remove("show"), 3500);
}

// ============================================
// 14. TIENDAS
// ============================================
function selectStore(index) {
    document.querySelectorAll(".store-item").forEach((item, i) => {
        if (i === index) item.classList.add("active");
        else item.classList.remove("active");
    });
}

// ============================================
// 15. CONTACTO
// ============================================
function handleContactForm(e) {
    e.preventDefault();
    const name = document.getElementById("contact-name").value;
    const btn = e.target.querySelector('button[type="submit"]');
    const orig = btn.innerHTML;
    btn.disabled = true;
    btn.innerHTML = '<i class="fa-solid fa-spinner fa-spin"></i> Enviando...';
    
    setTimeout(() => {
        showAlert("¡Mensaje Enviado!", name + ", tu mensaje ha sido recibido. Te responderemos a la brevedad.", "fa-paper-plane", "text-motos-accent");
        btn.disabled = false;
        btn.innerHTML = orig;
        e.target.reset();
    }, 1500);
}

// ============================================
// 16. INICIALIZACIÓN
// ============================================
document.addEventListener("DOMContentLoaded", function() {
    loadTheme();
    loadCart();
    renderFeatured();
    renderBrandFilters();
    renderCatalog();
    renderCartView();

    // Scroll del header
    const header = document.querySelector(".header");
    if (header) {
        window.addEventListener("scroll", function() {
            if (window.scrollY > 50) header.style.boxShadow = "var(--shadow-md)";
            else header.style.boxShadow = "none";
        });
    }

    console.log("✅ MOTOS - Inicializado correctamente");
    console.log("📦 Productos cargados:", ALL_PRODUCTS.length);
});