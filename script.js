// Cart array
let cart = [];

// Add product to cart
function addToCart(name, price) {

    let product = {
        name: name,
        price: price
    };

    cart.push(product);
    localStorage.setItem("vibeoraCart",JSON.stringify(cart));

    alert(name + " added to cart successfully!");

    console.log(cart);
    showCart();
}

// Show cart
function showCart() {

    let cartItems = document.getElementById("cart-items");
    let total = document.getElementById("cart-total");

    cartItems.innerHTML = "";

    if (cart.length === 0) {
        cartItems.innerHTML = "<p>Your cart is empty!</p>";
    }

    let sum = 0;

    cart.forEach((item, index) => {

        sum += item.price;

        cartItems.innerHTML += `
            <div>
                <h3>${item.name}</h3>
                <p>Price: ₹${item.price}</p>
                <button onclick="removeItem(${index})">Remove</button>
            </div>
        `;
    });

    total.innerText = sum;

    document.getElementById("cart-section")
        .scrollIntoView({ behavior: "smooth" });
}

// Remove product
function removeItem(index) {

    cart.splice(index, 1);
    localStorage.setItem("vibeoraCart",JSON.stringify(cart));

    showCart();
}

// Checkout
function checkout() {

    if (cart.length === 0) {
        alert("Your cart is empty!");
    } else {
        alert("Your order is ready for checkout!");
    }
}
// Load cart data in checkout page
function loadCheckout() {

    let savedCart = JSON.parse(
        localStorage.getItem("vibeoraCart")
    ) || [];

    let orderItems = document.getElementById("order-items");
    let orderTotal = document.getElementById("order-total");

    if (!orderItems || !orderTotal) {
        return;
    }

    orderItems.innerHTML = "";

    let total = 0;

    if (savedCart.length === 0) {
        orderItems.innerHTML = "Your cart is empty!";
    }

    savedCart.forEach(item => {

        orderItems.innerHTML += `
            <p>${item.name} - ₹${item.price}</p>
        `;

        total += item.price;
    });

    orderTotal.innerText = total;
}

// Place order
function placeOrder(event) {

    event.preventDefault();

    let name = document.getElementById("customerName").value;

    let savedCart = JSON.parse(
        localStorage.getItem("vibeoraCart")
    ) || [];

    if (savedCart.length === 0) {
        alert("Your cart is empty!");
        return;
    }

    localStorage.removeItem("vibeoraCart");

    window.location.href = "success.html";
}
loadCheckout();
function goToCheckout() {

    if (cart.length === 0) {
        alert("Your cart is empty!");
        return;
    }

    localStorage.setItem("vibeoraCart", JSON.stringify(cart));

    window.location.href = "checkout.html";
}
function makePayment() {

    let savedCart = JSON.parse(
        localStorage.getItem("vibeoraCart")
    ) || [];

    if (savedCart.length === 0) {
        alert("Your cart is empty!");
        return;
    }

    let name = document.getElementById("customerName").value;
    let email = document.getElementById("customerEmail").value;
    let phone = document.getElementById("customerPhone").value;
    let address = document.getElementById("customerAddress").value;

    if (!name || !email || !phone || !address) {
        alert("Please fill all customer details!");
        return;
    }

    window.location.href =
        "https://rzp.io/rzp/jxDZLOaw";
}
