
let cart = [];

function addToCart(name, price) {
    const existing = cart.find(item => item.name === name);

    if (existing) {
        existing.quantity++;
    } else {
        cart.push({
            name: name,
            price: price,
            quantity: 1
        });
    }

    updateCart();
}

function updateCart() {
    const cartItems = document.getElementById("cart-items");
    const cartCount = document.getElementById("cart-count");
    const totalElement = document.getElementById("total");

    cartItems.innerHTML = "";

    let total = 0;
    let count = 0;

    cart.forEach((item, index) => {
        total += item.price * item.quantity;
        count += item.quantity;

        cartItems.innerHTML += `
            <div class="cart-item">
                <div>
                    <strong>${item.name}</strong>
                    <p>${item.price.toLocaleString("uz-UZ")} so'm</p>
                </div>

                <div>
                    <button onclick="changeQuantity(${index}, -1)">-</button>
                    ${item.quantity}
                    <button onclick="changeQuantity(${index}, 1)">+</button>
                </div>
            </div>
        `;
    });

    cartCount.textContent = count;
    totalElement.textContent =
        "Jami: " + total.toLocaleString("uz-UZ") + " so'm";

    if (cart.length === 0) {
        cartItems.innerHTML = "<p>Savat hozircha bo'sh.</p>";
    }
}

function changeQuantity(index, amount) {
    cart[index].quantity += amount;

    if (cart[index].quantity <= 0) {
        cart.splice(index, 1);
    }

    updateCart();
}

function toggleCart() {
    document.getElementById("cart").classList.toggle("show");
}

function checkout() {
    if (cart.length === 0) {
        alert("Avval savatga taom qo'shing!");
        return;
    }

    const name = prompt("Ismingizni kiriting:");
    if (!name || !name.trim()) {
        alert("Ismingizni kiriting!");
        return;
    }

    const phone = prompt("Telefon raqamingizni kiriting:");
    if (!phone || !phone.trim()) {
        alert("Telefon raqamingizni kiriting!");
        return;
    }

    const address = prompt("Yetkazib berish manzilini kiriting:");
    if (!address || !address.trim()) {
        alert("Manzilni kiriting!");
        return;
    }

    alert(
        "Rahmat, " + name + "!\n" +
        "Buyurtmangiz qabul qilindi.\n" +
        "Telefon: " + phone + "\n" +
        "Manzil: " + address
    );

    cart = [];
    updateCart();
    toggleCart();
}

// MENYUNI SARALASH

const filterButtons = document.querySelectorAll(".filter-btn");
const foodCards = document.querySelectorAll(".food-card");

filterButtons.forEach(button => {
    button.addEventListener("click", () => {

        filterButtons.forEach(btn =>
            btn.classList.remove("active")
        );

        button.classList.add("active");

        const category = button.dataset.filter;

        foodCards.forEach(card => {
            if (
                category === "all" ||
                card.dataset.category === category
            ) {
                card.style.display = "block";
            } else {
                card.style.display = "none";
            }
        });
    });
});
