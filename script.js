// Data Produk (Bisa ditambah sesuai kebutuhan)
const products = [
    { id: 1, name: "Smartphone X1", price: 5000000, discount: 20, category: "produk", sub: "elektronik", promo: "diskon", img: "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=500" },
    { id: 2, name: "Laptop Pro 14", price: 15000000, discount: 50, category: "produk", sub: "elektronik", promo: "bundle", img: "https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=500" },
    { id: 3, name: "Wireless Earbuds", price: 1200000, discount: 10, category: "produk", sub: "elektronik", promo: "flashsale", img: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=500" },
    { id: 4, name: "Smartwatch v2", price: 2500000, discount: 75, category: "produk", sub: "elektronik", promo: "diskon", img: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=500" },
    { id: 5, name: "Baggy Short", price: 4500000, discount: 20, category: "produk", sub: "fashion", promo: "diskon", img: "bagshort.webp" },
    { id: 6, name: "Smart Bluetooth", price: 995000, discount: 50, category: "produk", sub: "elektronik", promo: "bundle", img: "bl.jpg" },
    { id: 7, name: "Boxy Kekini", price: 78000, discount: 10, category: "produk", sub: "fashion", promo: "flashsale", img: "boxy.jpg" },
    { id: 8, name: "Celana Cargo", price: 85000, discount: 75, category: "produk", sub: "fashion", promo: "diskon", img: "cargo.webp" },
    { id: 9, name: "Celana Bahan", price: 250000, discount: 20, category: "produk", sub: "fashion", promo: "diskon", img: "celban.jpg" },
    { id: 10, name: "Celana Pendek", price: 55000, discount: 50, category: "produk", sub: "fashion", promo: "bundle", img: "celpen.jpg" },
    { id: 11, name: "Rok Pendek Wanita", price: 87000, discount: 10, category: "produk", sub: "fashion", promo: "flashsale", img: "rok.webp" },
    { id: 12, name: "Celana Levis ", price: 225000, discount: 75, category: "produk", sub: "fashion", promo: "diskon", img: "celpis.jpg" },
    { id: 13, name: "Aksesoris Cincin Cewe Cantik", price:150000, discount: 50, category: "produk", sub: "aksesoris", promo: "bundle", img: "cincin.jpg" },
    { id: 14, name: "Tas Cewe Cantik", price: 230000, discount: 10, category: "produk", sub: "fashion", promo: "flashsale", img: "cwe.jpg" },
    { id: 15, name: "Celana Denim Kece", price: 450000, discount: 75, category: "produk", sub: "fashion", promo: "diskon", img: "denim.jpg" },
    { id: 16, name: "Gelang Cewe cantik", price: 450000, discount: 20, category: "produk", sub: "aksesoris", promo: "diskon", img: "gelang.jpg" },
    { id: 17, name: "Celana Joger ", price: 95000, discount: 50, category: "produk", sub: "fashion", promo: "bundle", img: "joger.jpg" },
    { id: 18, name: "kacamata  Gaya", price: 1200000, discount: 10, category: "produk", sub: "aksesoris", promo: "flashsale", img: "kacamata.jpg" },
    { id: 19, name: "Kamera Putih", price: 430000, discount: 75, category: "produk", sub: "elektronik", promo: "diskon", img: "kamera.jpg" },
    { id: 20, name: "Kacamata Bening", price: 157000, discount: 50, category: "produk", sub: "aksesoris", promo: "bundle", img: "kcmata.jpg" },
    { id: 21, name: "kemeja Garis Pria", price: 450000, discount: 10, category: "produk", sub: "fashion", promo: "flashsale", img: "keris.jpg" },
    { id: 22, name: "Kipas Portable", price: 560000, discount: 75, category: "produk", sub: "elektronik", promo: "diskon", img: "kipas.jpg" },
    { id: 23, name: "Kipas Portable Leher", price: 650000, discount: 20, category: "produk", sub: "elektronik", promo: "diskon", img: "kipasleher.jpg" },
    { id: 24, name: "Kupluk pria Kece", price: 200000, discount: 50, category: "produk", sub: "aksesoris", promo: "bundle", img: "kupluk.jpg" },
    { id: 25, name: "Baju Panjang Lucu", price: 2450000, discount: 10, category: "produk", sub: "fashion", promo: "flashsale", img: "longshirt.jpg" },
    { id: 26, name: "Jepitan Metalic", price: 78000, discount: 75, category: "produk", sub: "aksesoris", promo: "diskon", img: "metalik.jpg" },
    { id: 26, name: "Powerbank", price: 2500000, discount: 75, category: "produk", sub: "elektronik", promo: "diskon", img: "pb.jpg" },
    { id: 27, name: "Baju Polo Wanita", price: 350000, discount: 50, category: "produk", sub: "fashion", promo: "bundle", img: "polocw.webp" },
    { id: 28, name: "Baju Polo Pria", price: 350000, discount: 10, category: "produk", sub: "fashion", promo: "flashsale", img: "polocwo.webp" },
    { id: 29, name: "Printer", price: 2500000, discount: 75, category: "produk", sub: "elektronik", promo: "diskon", img: "printer.webp" },
    { id: 30, name: "Sweater", price: 450000, discount: 20, category: "produk", sub: "fashion", promo: "diskon", img: "sw.jpg" },
    { id: 31, name: "Tas Pria", price: 250000, discount: 50, category: "produk", sub: "fashion", promo: "bundle", img: "tas.webp" },
    { id: 32, name: "Hoodie Pria", price: 105000, discount: 10, category: "produk", sub: "fashion", promo: "flashsale", img: "tebel.webp" },
    { id: 33, name: "Vest", price: 350000, discount: 75, category: "produk", sub: "fashion", promo: "diskon", img: "vest.jpg" },
    { id: 34, name: "Topi Coklat ", price: 85000, discount: 50, category: "produk", sub: "aksesoris", promo: "bundle", img: "tocok.jpg" },
    { id: 35, name: "Tas Pink Lucu", price: 455000, discount: 10, category: "produk", sub: "fashion", promo: "flashsale", img: "taspink.webp" },
    { id: 36, name: "Slingbag Wanita", price: 370000, discount: 75, category: "produk", sub: "fashion", promo: "diskon", img: "tastem.jpg" },
    { id: 37, name: "Topi Polo Coklat", price: 95000, discount: 75, category: "produk", sub: "aksesoris", promo: "diskon", img: "pocok.webp" }
];

const promoList = [
    { name: "diskon", label: "Diskon Besar", img: "https://images.unsplash.com/photo-1607083206968-13611e3d76db?w=500" },
    { name: "flashsale", label: "Flash Sale", img: "https://images.unsplash.com/photo-1607082349566-187342175e2f?w=500" },
    { name: "bundle", label: "Paket Hemat", img: "diskon.png" }
];

let cart = [];

// Tampilkan Produk ke HTML
function displayProducts(items = products) {
    const productDisplay = document.getElementById('product-display');

    productDisplay.innerHTML = items.map(p => {

        const finalPrice = p.discount 
            ? p.price - (p.price * p.discount / 100) 
            : p.price;

        return `
        <div class="card">
            ${p.discount ? `<span class="badge">-${p.discount}%</span>` : ""}

            <img src="${p.img}" alt="${p.name}">

            <div class="card-info">
                <h3>${p.name}</h3>

                ${
                    p.discount 
                    ? `
                    <p class="price">
                        <span class="old-price">Rp ${p.price.toLocaleString('id-ID')}</span><br>
                        Rp ${finalPrice.toLocaleString('id-ID')}
                    </p>
                    `
                    : `<p class="price">Rp ${p.price.toLocaleString('id-ID')}</p>`
                }

                <button class="add-btn" onclick="addToCart(${p.id})">
                    Tambah Ke Keranjang
                </button>

                <button class="buy-now" onclick="buyNow(${p.id})">
                    Beli Sekarang
                </button>
            </div>
        </div>
        `;
    }).join('');
}

// Fungsi Tambah ke Keranjang
function addToCart(id) {
    const item = products.find(p => p.id === id);
    const existing = cart.find(p => p.id === id);

    if (existing) {
        existing.qty += 1;
    } else {
        cart.push({ ...item, qty: 1, checked: true });
    }

    updateCartUI();
}

// Hapus dari Keranjang
function removeFromCart(index) {
    cart.splice(index, 1);
    updateCartUI();
}

// Update Tampilan Keranjang
function updateCartUI() {
    const cartCount = document.getElementById('cart-count');
    const cartItems = document.getElementById('cart-items');
    const totalAmount = document.getElementById('total-amount');

    cartCount.innerText = cart.reduce((sum, item) => sum + item.qty, 0);

    if (cart.length === 0) {
        cartItems.innerHTML = '<p class="empty-msg">Keranjang masih kosong.</p>';
        totalAmount.innerText = "0";
        return;
    }

    let total = 0;

    cartItems.innerHTML = cart.map((item, index) => {
        if (item.checked) {
            total += item.price * item.qty;
        }

        return `
        <div class="cart-item">
            <input type="checkbox" ${item.checked ? "checked" : ""} 
                   onchange="toggleCheck(${index})">

            <div>
                <h4>${item.name}</h4>
                <small>Rp ${item.price.toLocaleString('id-ID')}</small>

                <div class="qty-control">
                    <button onclick="decreaseQty(${index})">-</button>
                    <span>${item.qty}</span>
                    <button onclick="increaseQty(${index})">+</button>
                </div>

                <strong>Rp ${(item.price * item.qty).toLocaleString('id-ID')}</strong>
            </div>

            <button class="remove-btn" onclick="removeFromCart(${index})">
                <i class="fas fa-trash"></i>
            </button>
        </div>
        `;
    }).join('');

    totalAmount.innerText = total.toLocaleString('id-ID');
}

// Modal Toggle
const modal = document.getElementById('cart-modal');
document.getElementById('cart-btn').onclick = () => modal.style.display = 'block';
document.querySelector('.close-btn').onclick = () => modal.style.display = 'none';

function checkout() {
    if (cart.length === 0) {
        alert("Keranjang Anda masih kosong!");
        return;
    }

    const phone = "6285711303909"; // nomor kamu

    let message = `Halo kak 👋\nSaya mau order:\n\n`;

    cart.forEach(item => {
        if (item.checked) {
            message += `🛍️ ${item.name}\n`;
            message += `Qty: ${item.qty}\n`;
            message += `Subtotal: Rp ${(item.price * item.qty).toLocaleString('id-ID')}\n\n`;
        }
    });

    const total = cart
        .filter(item => item.checked)
        .reduce((sum, item) => sum + item.price * item.qty, 0);

    message += `💰 Total: Rp ${total.toLocaleString('id-ID')}\n\n`;
    message += `Mohon diproses ya kak 🙏`;

    const url = `https://wa.me/${phone}?text=${encodeURIComponent(message)}`;

    // buka WhatsApp
    window.open(url, "_blank");

    // notif keren dikit
    alert("Anda akan diarahkan ke WhatsApp untuk menyelesaikan pembayaran.");

    // reset keranjang
    cart = [];
    updateCartUI();
    modal.style.display = 'none';
}

// Jalankan fungsi saat halaman dimuat
filterCategory('promo');

function displayProducts(items = products) {
    const productDisplay = document.getElementById('product-display');

    productDisplay.innerHTML = items.map(p => {

        const finalPrice = p.discount 
            ? p.price - (p.price * p.discount / 100) 
            : p.price;

        return `
        <div class="card">
            ${p.discount ? `<span class="badge">-${p.discount}%</span>` : ""}

            <img src="${p.img}" alt="${p.name}">

            <div class="card-info">
                <h3>${p.name}</h3>

                ${
                    p.discount 
                    ? `
                    <p class="price">
                        <span class="old-price">Rp ${p.price.toLocaleString('id-ID')}</span><br>
                        Rp ${finalPrice.toLocaleString('id-ID')}
                    </p>
                    `
                    : `<p class="price">Rp ${p.price.toLocaleString('id-ID')}</p>`
                }

                <button class="add-btn" onclick="addToCart(${p.id})">
                    Tambah Ke Keranjang
                </button>

                <button class="buy-now" onclick="buyNow(${p.id})">
                    Beli Sekarang
                </button>
            </div>
        </div>
        `;
    }).join('');
}

function increaseQty(index) {
    cart[index].qty++;
    updateCartUI();
}

function decreaseQty(index) {
    if (cart[index].qty > 1) {
        cart[index].qty--;
    } else {
        cart.splice(index, 1);
    }
    updateCartUI();
}

function toggleCheck(index) {
    cart[index].checked = !cart[index].checked;
    updateCartUI();
}

function buyNow(id) {
    const item = products.find(p => p.id === id);

    const phone = "6285711303909"; // GANTI nomor kamu (pakai 62 ya)

    const message = `
Halo kak 👋
Saya mau beli produk:

🛍️ ${item.name}
💰 Rp ${item.price.toLocaleString('id-ID')}

Apakah masih tersedia?
    `;

    const url = `https://wa.me/${phone}?text=${encodeURIComponent(message)}`;

    window.open(url, "_blank");
}

function filterCategory(category) {

    const promoDisplay = document.getElementById('promo-display');
    const productDisplay = document.getElementById('product-display');

    // ===== BERANDA =====
    if (category === "all") {

        // PROMO (BARIS ATAS)
        promoDisplay.innerHTML = `
            <div class="promo-wrapper">
                ${promoList.map(p => `
                    <div class="promo-card" onclick="filterPromo('${p.name}')">
                        <img src="${p.img}">
                        <div class="promo-info">
                            <h3>${p.label}</h3>
                            <p>Klik untuk lihat promo</p>
                        </div>
                    </div>
                `).join('')}
            </div>
        `;

        // PRODUK (BARIS BAWAH)
        displayProducts(products);

        document.getElementById('subcategory').innerHTML = "";
        return;
    }

    // ===== PROMO SAJA =====
    if (category === "promo") {
        promoDisplay.innerHTML = `
            <div class="promo-wrapper">
                ${promoList.map(p => `
                    <div class="promo-card" onclick="filterPromo('${p.name}')">
                        <img src="${p.img}">
                        <div class="promo-info">
                            <h3>${p.label}</h3>
                            <p>Klik untuk lihat promo</p>
                        </div>
                    </div>
                `).join('')}
            </div>
        `;

        productDisplay.innerHTML = "";
        document.getElementById('subcategory').innerHTML = "";
        return;
    }

    // ===== PRODUK =====
    promoDisplay.innerHTML = ""; // hapus promo

    let filtered = products.filter(p => p.category === category);
    displayProducts(filtered);

    const subs = [...new Set(filtered.map(p => p.sub))];

    document.getElementById('subcategory').innerHTML = subs.map(sub => `
        <button onclick="filterSub('${category}', '${sub}')">${sub}</button>
    `).join('');
}

function filterPromo(promo) {
    const filtered = products.filter(p => p.promo === promo);
    displayProducts(filtered);
}

function filterSub(category, sub) {
    const filtered = products.filter(p => 
        p.category === category && p.sub === sub
    );

    displayProducts(filtered);
}

function searchProduct() {
    const keyword = document.getElementById('search-input').value.toLowerCase();

    const filtered = products.filter(p => 
        p.name.toLowerCase().includes(keyword)
    );

    displayProducts(filtered);
}