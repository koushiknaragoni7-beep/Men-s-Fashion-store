function login() {
    const user = document.getElementById("username").value;
    const pass = document.getElementById("password").value;

    if (user === "owner" && pass === "1234") {
        sessionStorage.setItem("ownerLogin", "true");

        document.getElementById("loginBox").style.display = "none";
        document.getElementById("dashboard").style.display = "block";

        displayAdminProducts();
    } else {
        document.getElementById("loginMessage").textContent =
            "Invalid username or password";
    }
}

function logout() {
    sessionStorage.removeItem("ownerLogin");
    location.reload();
}

if (sessionStorage.getItem("ownerLogin") === "true") {
    document.getElementById("loginBox").style.display = "none";
    document.getElementById("dashboard").style.display = "block";
}

const form = document.getElementById("productForm");

form.addEventListener("submit", function(event) {
    event.preventDefault();

    const file = document.getElementById("productImage").files[0];

    if (!file) {
        alert("Please select a photo");
        return;
    }

    const reader = new FileReader();

    reader.onload = function() {
        const product = {
            id: document.getElementById("productId").value,
            category: document.getElementById("productCategory").value,
            name: document.getElementById("productName").value,
            price: document.getElementById("productPrice").value,
            description: document.getElementById("productDescription").value,
            image: reader.result
        };

        let products = JSON.parse(localStorage.getItem("products")) || [];

        products.push(product);

        localStorage.setItem("products", JSON.stringify(products));

        alert("Product added successfully!");

        form.reset();

        displayAdminProducts();
    };

    reader.readAsDataURL(file);
});

function displayAdminProducts() {

    const productList = document.getElementById("productList");

    if (!productList) return;

    const products = JSON.parse(localStorage.getItem("products")) || [];

    productList.innerHTML = "";

    products.forEach((product, index) => {

        productList.innerHTML += `
            <div class="admin-product">

                <img src="${product.image}" width="100">

                <h3>${product.name}</h3>

                <p>Product ID: ${product.id}</p>

                <p>Category: ${product.category}</p>

                <p>Price: ₹${product.price}</p>

                <button onclick="deleteProduct(${index})">
                    Delete 🗑️
                </button>

            </div>
        `;
    });
}

function deleteProduct(index) {

    if (!confirm("Are you sure you want to delete this product?")) {
        return;
    }

    let products = JSON.parse(localStorage.getItem("products")) || [];

    products.splice(index, 1);

    localStorage.setItem("products", JSON.stringify(products));

    displayAdminProducts();

    alert("Product deleted successfully!");
}

displayAdminProducts();