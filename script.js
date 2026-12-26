var canteenName = "RGUKT Campus Canteen";
let cartCount = 0;
const gstRate = 5;

console.log(canteenName);
console.log(gstRate);


// 1. VARIABLES AND SCOPE

function showScope() {
    var a = "I am a var variable";
    let b = "I am a let variable";
    const c = "I am a const variable";

    function innerFunction() {
        let message = "Lexical scope: " + a;
        return message;
    }

    if (true) {
        let blockMessage = "Block scope is working";
        console.log(blockMessage);
    }

    document.getElementById("scopeResult").innerHTML =
        a + "<br>" + b + "<br>" + c + "<br>" + innerFunction();

    console.log("Global scope:", canteenName);
}


// 2. FUNCTIONS

// Function declaration
function calculateTotal(price, quantity) {
    return price * quantity;
}

// Function expression
const calculateGST = function(amount) {
    return amount * 0.05;
};

// Arrow function
const calculateDiscount = (amount) => amount * 0.10;

// Function without parameters
function welcome() {
    return "Welcome to RGUKT Canteen";
}

// Function with parameters
function displayFood(item) {
    return "Selected food: " + item;
}

// Anonymous function is demonstrated in the event section.

function showFunctions() {
    let total = calculateTotal(100, 2);
    let gst = calculateGST(total);
    let discount = calculateDiscount(total);

    document.getElementById("functionResult").innerHTML =
        welcome() + "<br>" +
        displayFood("Biryani") + "<br>" +
        "Total: ₹" + total + "<br>" +
        "GST: ₹" + gst + "<br>" +
        "Discount: ₹" + discount;

    console.log("Function demonstration completed");
}


// 3. MOUSE EVENTS

let mouseBox = document.getElementById("mouseBox");

mouseBox.addEventListener("mouseover", function() {
    mouseBox.style.backgroundColor = "lightgreen";
    document.getElementById("mouseResult").innerHTML =
        "Mouse entered the box";
});

mouseBox.addEventListener("mouseout", function() {
    mouseBox.style.backgroundColor = "lightblue";
    document.getElementById("mouseResult").innerHTML =
        "Mouse left the box";
});

mouseBox.addEventListener("dblclick", function() {
    document.getElementById("mouseResult").innerHTML =
        "You double-clicked the box";
});


// 4. KEYBOARD EVENTS

let keyboardInput = document.getElementById("keyboardInput");

keyboardInput.addEventListener("keydown", function(event) {
    document.getElementById("keyboardResult").innerHTML =
        "Key pressed: " + event.key;
});

keyboardInput.addEventListener("keyup", function() {
    console.log("Keyboard key released");
});


// 5. FORM EVENTS

let demoForm = document.getElementById("demoForm");
let studentName = document.getElementById("studentName");

studentName.addEventListener("focus", function() {
    studentName.style.backgroundColor = "lightyellow";
});

studentName.addEventListener("blur", function() {
    studentName.style.backgroundColor = "white";
});

demoForm.addEventListener("submit", function(event) {
    event.preventDefault();

    if (studentName.value.trim() === "") {
        document.getElementById("formResult").innerHTML =
            "Please enter your name";
    } else {
        document.getElementById("formResult").innerHTML =
            "Welcome " + studentName.value;
    }
});


// 6. DOM EVENT PROPERTY

document.getElementById("domButton").onclick = function() {
    document.getElementById("triggerResult").innerHTML =
        "DOM event property executed";
};


// 7. ADD AND REMOVE EVENT LISTENER

let listenerButton = document.getElementById("listenerButton");
let removeButton = document.getElementById("removeButton");

function showListenerMessage() {
    document.getElementById("triggerResult").innerHTML =
        "Event listener is working";
}

listenerButton.addEventListener("click", showListenerMessage);

removeButton.addEventListener("click", function() {
    listenerButton.removeEventListener("click", showListenerMessage);

    document.getElementById("triggerResult").innerHTML =
        "Event listener removed";
});


// 8. CLICK() EVENT TRIGGER

document.getElementById("autoButton").addEventListener("click", function() {
    let firstButton = document.querySelector(".addButton");

    firstButton.click();

    document.getElementById("triggerResult").innerHTML =
        "First food item automatically added to cart";
});


// 9. POPUP BOXES

function showAlert() {
    alert("Welcome to RGUKT Campus Canteen!");
}

function showConfirm() {
    let result = confirm("Do you want to continue?");

    if (result) {
        document.getElementById("popupResult").innerHTML =
            "You clicked OK";
    } else {
        document.getElementById("popupResult").innerHTML =
            "You clicked Cancel";
    }
}

function getCustomerName() {
    let name = prompt("Enter your name:");

    if (name !== null && name.trim() !== "") {
        document.getElementById("popupResult").innerHTML =
            "Welcome " + name;
    } else {
        document.getElementById("popupResult").innerHTML =
            "Name was not entered";
    }
}


// 10. SHOPPING CART

let cart = [];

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

    // Triggering a custom cart event
    let cartEvent = new Event("itemAdded");
    document.getElementById("cart").dispatchEvent(cartEvent);
}


// Listening for custom cart event
document.getElementById("cart").addEventListener("itemAdded", function() {
    console.log("Cart updated successfully");
});


// 11. DISPLAY CART ITEMS

function displayCart() {
    let cartItems = document.getElementById("cartItems");
    let subtotal = 0;
    cartItems.innerHTML = "";

    document.getElementById("emptyMessage").style.display =
        cart.length === 0 ? "block" : "none";

    cart.forEach(function(item, index) {
        let itemTotal = item.price * item.quantity;
        subtotal = subtotal + itemTotal;

        cartItems.innerHTML += `
            <div class="cartItem">
                <h3>${item.name}</h3>
                <p>Price: ₹${item.price}</p>
                <p>Quantity: ${item.quantity}</p>
                <p>Subtotal: ₹${itemTotal}</p>

                <button onclick="changeQuantity(${index}, 1)">+</button>
                <button onclick="changeQuantity(${index}, -1)">-</button>
                <button onclick="removeItem(${index})">Remove</button>
            </div>
        `;
    });

    updateBill(subtotal);
}


// 12. CHANGE QUANTITY

function changeQuantity(index, value) {
    cart[index].quantity += value;

    if (cart[index].quantity <= 0) {
        cart.splice(index, 1);
    }

    displayCart();
}


// 13. REMOVE ITEM

function removeItem(index) {
    cart.splice(index, 1);
    displayCart();
}


// 14. BILL CALCULATION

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


// 15. SEARCH FOOD ITEMS

let searchFood = document.getElementById("searchFood");

searchFood.addEventListener("input", function() {
    let searchValue = searchFood.value.toLowerCase();
    let foods = document.querySelectorAll(".food");

    foods.forEach(function(food) {
        let foodName = food.querySelector("h3").innerHTML.toLowerCase();

        if (foodName.includes(searchValue)) {
            food.style.display = "block";
        } else {
            food.style.display = "none";
        }
    });
});

searchFood.addEventListener("keyup", function() {
    console.log("Search updated");
});


// 16. CUSTOM EVENT

document.getElementById("customButton").addEventListener("click", function() {
    let orderEvent = new CustomEvent("orderPlaced", {
        detail: {
            orderId: 101,
            status: "Success"
        }
    });

    document.getElementById("cart").dispatchEvent(orderEvent);
});

document.getElementById("cart").addEventListener("orderPlaced", function(event) {
    document.getElementById("triggerResult").innerHTML =
        "Custom Event: Order " +
        event.detail.orderId + " - " + event.detail.status;
});


// 17. PLACE ORDER

document.getElementById("placeOrderButton").addEventListener("click", function() {

    if (cart.length === 0) {
        alert("Please add food items to your cart");
        return;
    }

    let confirmOrder = confirm("Do you want to place this order?");

    if (confirmOrder) {
        let customerName = prompt("Enter your name:");

        if (customerName === null || customerName.trim() === "") {
            alert("Please enter your name. Order not placed.");
            return;
        }

        document.getElementById("orderResult").innerHTML =
            "Thank you " + customerName +
            "! Your order has been placed successfully.";

        alert("Order placed successfully!");

        // Custom event after placing order
        let orderEvent = new CustomEvent("orderPlaced", {
            detail: {
                orderId: 101,
                status: "Success"
            }
        });

        document.getElementById("cart").dispatchEvent(orderEvent);

        cart = [];
        displayCart();
    } else {
        document.getElementById("orderResult").innerHTML =
            "Order cancelled";
    }
});


// 18. WINDOW AND DOCUMENT EVENTS

window.addEventListener("load", function() {
    console.log("Website loaded successfully");
});

document.addEventListener("DOMContentLoaded", function() {
    console.log("HTML document loaded");
});
window.addEventListener("resize", function() {
    console.log("Window size changed");
});

window.addEventListener("scroll", function() {
    console.log("Page scrolling");
});
(function() {
    console.log("Campus Canteen Application Initialized");
    displayCart();
})();