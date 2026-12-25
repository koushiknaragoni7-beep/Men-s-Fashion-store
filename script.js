let products = [];

function loadProducts() {
    products = JSON.parse(localStorage.getItem("products")) || [];
    displayProducts();
}

function displayProducts() {

    document.getElementById("shirts").innerHTML = "";
    document.getElementById("tshirts").innerHTML = "";
    document.getElementById("jeans").innerHTML = "";

    products.forEach(product => {

        let card = `
            <div class="product-card">
                <img src="${product.image}">
                <h3>${product.name}</h3>
                <p>Product ID: ${product.id}</p>
                <p>${product.description}</p>
                <h3>₹${product.price}</h3>
                <button onclick="addToCart('${product.id}')">
    Add to Cart 🛒
</button>
            </div>
        `;

        if (product.category === "Shirts") {
            document.getElementById("shirts").innerHTML += card;
        }

        if (product.category === "T-Shirts") {
            document.getElementById("tshirts").innerHTML += card;
        }

        if (product.category === "Jeans") {
            document.getElementById("jeans").innerHTML += card;
        }
    });
}

function orderProduct(id) {

    const product = products.find(p => p.id === id);

    const message = `Hello! I want to order this product.

Product ID: ${product.id}
Product Name: ${product.name}
Category: ${product.category}
Price: ₹${product.price}`;

    const whatsappURL =
        "https://wa.me/916305235445?text=" +
        encodeURIComponent(message);

    window.open(whatsappURL, "_blank");
}

loadProducts();
let cart = [];

function addToCart(id) {

    const product = products.find(p => p.id === id);

    if (!product) {
        alert("Product not found!");
        return;
    }

    const existing = cart.find(p => p.id === id);

    if (existing) {
        existing.quantity++;
    } else {
        cart.push({
            ...product,
            quantity: 1
        });
    }

    displayCart();

    alert("Product added to cart!");
}

function displayCart() {

    const cartItems = document.getElementById("cartItems");

    cartItems.innerHTML = "";

    let total = 0;

    cart.forEach((item, index) => {

        total += Number(item.price) * item.quantity;

        cartItems.innerHTML += `
            <div class="cart-item">

                <h3>${item.name}</h3>

                <p>Product ID: ${item.id}</p>

                <p>Category: ${item.category}</p>

                <p>Price: ₹${item.price}</p>

                <p>Quantity: ${item.quantity}</p>

                <p>Subtotal: ₹${Number(item.price) * item.quantity}</p>

                <button onclick="cart[index].quantity++; displayCart();">
                    +
                </button>

                <button onclick="decreaseQuantity(${index})">
                    -
                </button>

                <button class="remove-btn"
                onclick="removeFromCart(${index})">
                    Remove
                </button>

            </div>
        `;
    });

    document.getElementById("cartTotal").textContent = total;
}

function decreaseQuantity(index) {

    if (cart[index].quantity > 1) {
        cart[index].quantity--;
    } else {
        cart.splice(index, 1);
    }

    displayCart();
}

function removeFromCart(index) {

    cart.splice(index, 1);

    displayCart();
}

function checkoutWhatsApp() {

    if (cart.length === 0) {
        alert("Your cart is empty!");
        return;
    }

    let message = "Hello! I want to place an order.\n\n";

    cart.forEach(item => {

        message +=
            "Product ID: " + item.id + "\n" +
            "Name: " + item.name + "\n" +
            "Category: " + item.category + "\n" +
            "Price: ₹" + item.price + "\n" +
            "Quantity: " + item.quantity + "\n" +
            "Subtotal: ₹" + (Number(item.price) * item.quantity) +
            "\n\n";
    });

    let total = cart.reduce(
        (sum, item) => sum + Number(item.price) * item.quantity,
        0
    );

    message += "Total Amount: ₹" + total;

    const phone = "91YOURNUMBER";

    const url =
        "https://wa.me/" + phone +
        "?text=" + encodeURIComponent(message);

    window.open(url, "_blank");
}