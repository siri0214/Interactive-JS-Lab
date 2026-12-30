var canteenName = "RGUKT Campus Canteen";
let cartCount = 0;
const gstRate = 5;

console.log(canteenName);
console.log(gstRate);

let cart = [];

document.addEventListener("DOMContentLoaded", function () {

    // TYPEWRITER EFFECT

    var app = document.getElementById("welcome-text");

    if (app && typeof Typewriter !== "undefined") {
        var typewriter = new Typewriter(app, {
            loop: true,
            delay: 75
        });

        typewriter
            .typeString("Welcome to RGUKT Campus Canteen!")
            .pauseFor(2000)
            .deleteAll()
            .typeString("Order your favourite food here!")
            .pauseFor(2000)
            .start();
    }
    // PARTICLES BACKGROUND EFFECT

    if (typeof particlesJS !== "undefined") {
        particlesJS("particles-js", {
            particles: {
                number: {
                    value: 50,
                    density: {
                        enable: true,
                        value_area: 800
                    }
                },
                color: {
                    value: "#28704b"
                },
                shape: {
                    type: "circle"
                },
                opacity: {
                    value: 0.5
                },
                size: {
                    value: 3
                },
                line_linked: {
                    enable: true,
                    distance: 150,
                    color: "#28704b",
                    opacity: 0.4,
                    width: 1
                },
                move: {
                    enable: true,
                    speed: 2
                }
            },
            interactivity: {
                detect_on: "canvas",
                events: {
                    onhover: {
                        enable: true,
                        mode: "grab"
                    },
                    onclick: {
                        enable: true,
                        mode: "push"
                    }
                }
            },
            retina_detect: true
        });
    }

    // ADD FOOD TO CART

    let foodButtons = document.querySelectorAll(".addButton");

    foodButtons.forEach(function(button) {
        button.addEventListener("click", function() {
            let name = button.getAttribute("data-name");
            let price = Number(button.getAttribute("data-price"));

            addToCart(name, price);
        });
    });

    function addToCart(name, price) {
        let item = cart.find(function(food) {
            return food.name === name;
        });

        if (item) {
            item.quantity++;
        } else {
            cart.push({
                name: name,
                price: price,
                quantity: 1
            });
        }

        displayCart();
    }

    // DISPLAY CART

    function displayCart() {
        let cartItems = document.getElementById("cartItems");
        let subtotal = 0;

        if (!cartItems) return;

        cartItems.innerHTML = "";

        let emptyMessage = document.getElementById("emptyMessage");

        if (emptyMessage) {
            emptyMessage.style.display =
                cart.length === 0 ? "block" : "none";
        }

        cart.forEach(function(item, index) {
            let itemTotal = item.price * item.quantity;
            subtotal += itemTotal;

            cartItems.innerHTML += `
                <div class="cartItem">
                    <h3>${item.name}</h3>
                    <p>Price: ₹${item.price}</p>
                    <p>Quantity: ${item.quantity}</p>
                    <p>Subtotal: ₹${itemTotal}</p>

                    <button data-index="${index}"
                    data-action="increase">+</button>

                    <button data-index="${index}"
                    data-action="decrease">-</button>

                    <button data-index="${index}"
                    data-action="remove">Remove</button>
                </div>
            `;
        });

        updateBill(subtotal);
    }

    // CART BUTTON ACTIONS

    let cartItems = document.getElementById("cartItems");

    if (cartItems) {
        cartItems.addEventListener("click", function(event) {
            let button = event.target;

            if (button.tagName !== "BUTTON") return;

            let index = Number(button.dataset.index);
            let action = button.dataset.action;

            if (action === "increase") {
                cart[index].quantity++;
            }

            if (action === "decrease") {
                cart[index].quantity--;

                if (cart[index].quantity <= 0) {
                    cart.splice(index, 1);
                }
            }

            if (action === "remove") {
                cart.splice(index, 1);
            }

            displayCart();
        });
    }

    // BILL CALCULATION

    function calculateGST(subtotal) {
        return subtotal * gstRate / 100;
    }

    function calculateDiscount(subtotal) {
        return subtotal * 10 / 100;
    }

    function updateBill(subtotal) {
        let gst = calculateGST(subtotal);
        let discount = calculateDiscount(subtotal);
        let finalAmount = subtotal + gst - discount;

        document.getElementById("subtotal").innerHTML =
            subtotal.toFixed(2);

        document.getElementById("gst").innerHTML =
            gst.toFixed(2);

        document.getElementById("discount").innerHTML =
            discount.toFixed(2);

        document.getElementById("finalAmount").innerHTML =
            finalAmount.toFixed(2);

        cartCount = cart.length;
        console.log("Cart items:", cartCount);
    }

    // SEARCH FOOD

    let searchFood = document.getElementById("searchFood");

    if (searchFood) {
        searchFood.addEventListener("input", function() {
            let searchValue = searchFood.value.toLowerCase();
            let foods = document.querySelectorAll(".food");

            foods.forEach(function(food) {
                let foodName =
                    food.querySelector("h3").innerHTML.toLowerCase();

                food.style.display =
                    foodName.includes(searchValue) ? "block" : "none";
            });
        });
    }

    // PLACE ORDER

    let placeOrderButton =
        document.getElementById("placeOrderButton");

    if (placeOrderButton) {
        placeOrderButton.addEventListener("click", function() {

            if (cart.length === 0) {
                alert("Please add food items to your cart");
                return;
            }

            let confirmOrder =
                confirm("Do you want to place this order?");

            if (confirmOrder) {
                let customerName = prompt("Enter your name:");

                if (!customerName || customerName.trim() === "") {
                    alert("Please enter your name. Order not placed.");
                    return;
                }

                document.getElementById("orderResult").innerHTML =
                    "Thank you " + customerName +
                    "! Your order has been placed successfully.";

                alert("Order placed successfully!");

                cart = [];
                displayCart();

            } else {
                document.getElementById("orderResult").innerHTML =
                    "Order cancelled";
            }
        });
    }

    console.log("Campus Canteen Application Initialized");

    displayCart();

});