// =========================
// ЛОКАЛЬНАЯ БАЗА ДАННЫХ МЕНЮ
// =========================

const menuDB = {
    "Напитки": [
        { 
            name: "Американо", 
            desc: "Горячий кофе", 
            ingredients: "Кофе арабика, вода", 
            weight: "250 мл", 
            price: 150,
            modelId: "americano"  // ← добавил ID для модели
        },
        { 
            name: "Капучино", 
            desc: "Кофе с молочной пеной", 
            ingredients: "Эспрессо, молоко", 
            weight: "300 мл", 
            price: 190,
            modelId: "cappuccino"
        },
        { 
            name: "Латте", 
            desc: "Мягкий кофейный напиток", 
            ingredients: "Эспрессо, молоко", 
            weight: "350 мл", 
            price: 210,
            modelId: "latte"
        }
    ],
    "Салаты": [
        { 
            name: "Цезарь", 
            desc: "Классический салат", 
            ingredients: "Курица, салат, соус, сыр", 
            weight: "220 г", 
            price: 350,
            modelId: "caesar"
        },
        { 
            name: "Греческий", 
            desc: "Овощной салат", 
            ingredients: "Овощи, фета, масло", 
            weight: "250 г", 
            price: 300,
            modelId: "greek"
        }
    ],
    "Закуски": [
        { 
            name: "Картофель фри", 
            desc: "Хрустящий картофель", 
            ingredients: "Картофель, масло, соль", 
            weight: "150 г", 
            price: 200,
            modelId: "fries"
        },
        { 
            name: "Сырные палочки", 
            desc: "Жареный сыр", 
            ingredients: "Сыр, панировка", 
            weight: "120 г", 
            price: 280,
            modelId: "cheese"
        },
        { 
            name: "Брускетта", 
            desc: "Итальянская закуска", 
            ingredients: "Хлеб, помидоры, масло", 
            weight: "120 г", 
            price: 260,
            modelId: "bruschetta"
        }
    ],
    "Основные блюда": [
        { 
            name: "Паста Карбонара", 
            desc: "Сливочная паста", 
            ingredients: "Спагетти, бекон, сливки", 
            weight: "320 г", 
            price: 450,
            modelId: "pasta"
        },
        { 
            name: "Бургер", 
            desc: "Сочный бургер", 
            ingredients: "Булка, котлета, сыр", 
            weight: "350 г", 
            price: 420,
            modelId: "burger"
        }
    ]
};

// =========================
// ⭐⭐⭐ СВОИ 3D МОДЕЛИ ИЗ SKETCHFAB ⭐⭐⭐
// =========================
// КАК ДОБАВИТЬ:
// 1. Найди модель на sketchfab.com
// 2. Нажми "Embed" (</>)
// 3. Скопируй ссылку из src="..."
// 4. Вставь ниже вместо "https://..."

const MODELS_3D = {
    // ☕ НАПИТКИ
    "americano": "https://sketchfab.com/models/909bb0d112484b6c84c843511a90849a/embed",
    "cappuccino": "https://sketchfab.com/models/a29e1ca3f7cd43fc895fee640399247c/embed",
    "latte": "https://sketchfab.com/models/1845f5047fbf42f393b43b79a7b60c7e/embed",
    
    // 🥗 САЛАТЫ
    "caesar": "https://sketchfab.com/models/2b322d2c98174d419e1b492d6833aaef/embed",
    "greek": "https://sketchfab.com/models/fe0bc203de2b46189f11b8e96afc1fd6/embed",
    
    // 🍟 ЗАКУСКИ
    "fries": "https://sketchfab.com/models/4e086fa0d404486fb492e5aafdf39341/embed",
    "cheese": "https://sketchfab.com/models/9a4a00db91124e71994ed0487f8c9e7e/embed",
    "bruschetta": "https://sketchfab.com/models/ebe7d273775a4876a1edfa2abf4a9291/embed",
    
    // 🍝 ОСНОВНЫЕ БЛЮДА
    "pasta": "https://sketchfab.com/models/a3fdf4fb52474379b9f251414235681b/embed",
    "burger": "https://sketchfab.com/models/b1fa9233f7794fbbb560167c6234fecc/embed",
    
    // МОДЕЛЬ ПО УМОЛЧАНИЮ (если для какого-то блюда нет своей)
    "default": "https://sketchfab.com/3d-models/free-coffee-cup-3d-model/embed"
};

// =========================
// SPA НАВИГАЦИЯ
// =========================

const app = document.getElementById("app");

async function loadPage(page) {
    try {
        const res = await fetch(`frontend/pages/${page}.html`);
        if (!res.ok) throw new Error(`Страница ${page}.html не найдена`);
        const html = await res.text();
        app.innerHTML = html;
        if (page === "menu") {
            initMenu();
        }
        window.scrollTo(0, 0);
    } catch (error) {
        console.error(error);
        app.innerHTML = `<h2 style="color: red; padding: 100px; text-align: center;">Ошибка загрузки страницы "${page}"</h2>`;
    }
}

loadPage("home");

document.querySelectorAll(".header__list-link").forEach(link => {
    link.addEventListener("click", (e) => {
        e.preventDefault();
        document.querySelectorAll(".header__list-link").forEach(l => l.classList.remove("active"));
        link.classList.add("active");
        loadPage(link.dataset.page);
    });
});

document.addEventListener("click", (e) => {
    if (e.target.matches(".hero_button")) {
        e.preventDefault();
        const page = e.target.dataset.page;
        if (page) {
            document.querySelectorAll(".header__list-link").forEach(l => l.classList.remove("active"));
            const activeLink = document.querySelector(`.header__list-link[data-page="${page}"]`);
            if (activeLink) activeLink.classList.add("active");
            loadPage(page);
        }
    }
});

// =========================
// БУРГЕР-МЕНЮ
// =========================

function initBurgerMenu() {
    const burger = document.createElement("button");
    burger.className = "burger";
    burger.innerHTML = "<span></span><span></span><span></span>";
    const nav = document.querySelector(".header_container_nav");
    const headerList = document.querySelector(".header__list");
    if (nav && !document.querySelector(".burger")) {
        nav.insertBefore(burger, headerList);
        burger.addEventListener("click", () => {
            burger.classList.toggle("active");
            headerList.classList.toggle("active");
        });
    }
}

// =========================
// БЛЮДА ДНЯ
// =========================

function renderDailySpecial() {
    const allDishes = Object.values(menuDB).flat();
    const shuffled = [...allDishes].sort(() => Math.random() - 0.5);
    const specials = shuffled.slice(0, 3);
    const list = document.getElementById("dailySpecialList");
    if (!list) return;
    list.innerHTML = "";
    specials.forEach(dish => {
        const card = document.createElement("div");
        card.className = "daily_card";
        card.innerHTML = `
            <h3>${dish.name}</h3>
            <p>${dish.desc}</p>
            <p><b>Состав:</b> ${dish.ingredients}</p>
            <p><b>Вес:</b> ${dish.weight}</p>
            <p class="price"><b>${dish.price} ₽</b></p>
        `;
        list.appendChild(card);
    });
}

setInterval(() => {
    if (document.getElementById("dailySpecialList")) renderDailySpecial();
}, 60000);

// =========================
// КОРЗИНА
// =========================

let cart = [];

function addToCart(dish) {
    cart.push(dish);
    renderCart();
}

function renderCart() {
    const cartList = document.getElementById("cartList");
    const totalEl = document.getElementById("cartTotal");
    if (!cartList || !totalEl) return;
    cartList.innerHTML = "";
    let total = 0;
    cart.forEach((item, index) => {
        const li = document.createElement("li");
        li.innerHTML = `${item.name} — ${item.price} ₽ <button class="remove-item" data-index="${index}">✕</button>`;
        cartList.appendChild(li);
        total += item.price;
    });
    totalEl.textContent = total + " ₽";
}

function initCartControls() {
    const clearBtn = document.getElementById("clearCart");
    const payBtn = document.getElementById("payBtn");
    if (clearBtn) clearBtn.onclick = () => { cart = []; renderCart(); };
    if (payBtn) {
        payBtn.onclick = () => {
            if (cart.length === 0) { alert("Корзина пуста!"); return; }
            alert("✅ Оплата прошла успешно! Спасибо за заказ ❤️");
            cart = [];
            renderCart();
        };
    }
    document.addEventListener("click", (e) => {
        if (e.target.classList.contains("remove-item")) {
            const index = parseInt(e.target.dataset.index);
            cart.splice(index, 1);
            renderCart();
        }
    });
}

// =========================
// 3D МОДАЛЬНОЕ ОКНО (С РАЗНЫМИ МОДЕЛЯМИ)
// =========================

function open3DModal(dish) {
    // Берём модель по modelId, если нет — используем default
    let modelUrl = MODELS_3D[dish.modelId] || MODELS_3D["default"];
    
    const modalHTML = `
        <div class="modal-3d" id="modal3D">
            <div class="modal-3d-content">
                <button class="modal-3d-close" id="close3D">✕</button>
                <iframe src="${modelUrl}" 
                        width="100%" 
                        height="100%" 
                        frameborder="0" 
                        allow="autoplay; fullscreen; xr-spatial-tracking" 
                        allowfullscreen>
                </iframe>
            </div>
        </div>
    `;
    
    document.body.insertAdjacentHTML("beforeend", modalHTML);
    const modal = document.getElementById("modal3D");
    const closeBtn = document.getElementById("close3D");
    
    modal.style.display = "flex";
    
    closeBtn.onclick = () => modal.remove();
    modal.onclick = (e) => { if (e.target === modal) modal.remove(); };
}

// =========================
// ИНИЦИАЛИЗАЦИЯ МЕНЮ
// =========================

function initMenu() {
    renderDailySpecial();
    initSideCategories();
    initCartControls();
    renderCart();
    initBurgerMenu();
}

function initSideCategories() {
    const buttons = document.querySelectorAll(".side_cat_btn");
    if (buttons.length === 0) return;
    buttons.forEach(btn => {
        btn.addEventListener("click", () => {
            buttons.forEach(b => b.classList.remove("active"));
            btn.classList.add("active");
            renderMenuCategory(btn.dataset.cat);
        });
    });
    if (buttons[0]) {
        buttons[0].classList.add("active");
        renderMenuCategory(buttons[0].dataset.cat);
    }
}

function renderMenuCategory(category) {
    const container = document.querySelector(".menu_items");
    if (!container) return;
    container.innerHTML = "";
    const block = document.createElement("div");
    block.className = "menu_category";
    block.innerHTML = `<h2 class="menu_cat_title">${category}</h2>`;
    
    menuDB[category].forEach(item => {
        const itemHTML = `
            <div class="menu_item" data-name="${item.name}">
                <div class="menu_item_inner">
                    <div class="menu_item_front">
                        <h3>${item.name}</h3>
                        <p>${item.desc}</p>
                        <p><b>Состав:</b> ${item.ingredients}</p>
                        <p><b>Вес:</b> ${item.weight}</p>
                        <p class="price"><b>${item.price} ₽</b></p>
                        <button class="add_to_cart" data-name="${item.name}">🛒 Добавить в корзину</button>
                        <button class="view_3d" data-name="${item.name}">🔮 3D-просмотр</button>
                    </div>
                </div>
            </div>
        `;
        block.innerHTML += itemHTML;
    });
    
    container.appendChild(block);
    initAddToCartButtons();
    init3DViewButtons();
}

function initAddToCartButtons() {
    document.querySelectorAll(".add_to_cart").forEach(btn => {
        btn.addEventListener("click", (e) => {
            e.stopPropagation();
            const name = btn.dataset.name;
            const dish = Object.values(menuDB).flat().find(d => d.name === name);
            if (dish) addToCart(dish);
        });
    });
}

function init3DViewButtons() {
    document.querySelectorAll(".view_3d").forEach(btn => {
        btn.addEventListener("click", (e) => {
            e.stopPropagation();
            const name = btn.dataset.name;
            const dish = Object.values(menuDB).flat().find(d => d.name === name);
            if (dish) open3DModal(dish);
        });
    });
}

setTimeout(initBurgerMenu, 100);