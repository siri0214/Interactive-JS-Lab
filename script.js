const changeIntro = document.getElementById("changeIntro");

changeIntro.addEventListener("click", function() {

    document.getElementById("introText").textContent =
        "JavaScript makes websites interactive!";

});
var student = "Ravi";

let age = 20;

const country = "India";

console.log(student);
console.log(age);
console.log(country);
document.getElementById("showName")
.addEventListener("click", function() {

    let name = document.getElementById("userName").value;

    if (name.trim() === "") {
        document.getElementById("nameOutput").textContent =
            "Please enter your name!";
    } else {
        document.getElementById("nameOutput").textContent =
            "Hello " + name + "!";
    }

});
function add(a, b) {
    return a + b;
}

document.getElementById("addButton")
.addEventListener("click", function() {

    let num1 = Number(document.getElementById("num1").value);

    let num2 = Number(document.getElementById("num2").value);

    let result = add(num1, num2);

    document.getElementById("sumOutput").textContent =
        "Addition Result: " + result;

});
document.getElementById("eventButton")
.addEventListener("click", function() {

    document.getElementById("eventOutput").textContent =
        "Button clicked successfully!";

});
document.getElementById("liveInput")
.addEventListener("input", function() {

    document.getElementById("liveOutput").textContent =
        "You typed: " + this.value;

});
document.getElementById("clickTrigger")
.addEventListener("click", function() {

    document.getElementById("clickOutput").textContent =
        "Click event triggered!";

});
document.getElementById("hoverBox")
.addEventListener("mouseover", function() {

    this.style.backgroundColor = "lightgreen";

    this.textContent = "Mouseover event triggered!";

});
document.getElementById("keyInput")
.addEventListener("keydown", function(event) {

    document.getElementById("keyOutput").textContent =
        "You pressed: " + event.key;

});
document.getElementById("alertButton")
.addEventListener("click", function() {

    alert("Welcome to JavaScript!");

});
document.getElementById("confirmButton")
.addEventListener("click", function() {

    let answer = confirm("Do you want to continue?");

    if (answer) {

        document.getElementById("confirmOutput").textContent =
            "You clicked OK!";

    } else {

        document.getElementById("confirmOutput").textContent =
            "You clicked Cancel!";

    }

});
document.getElementById("promptButton")
.addEventListener("click", function() {

    let name = prompt("What is your name?");

    if (name === null) {

        document.getElementById("promptOutput").textContent =
            "You cancelled the prompt.";

    } else if (name.trim() === "") {

        document.getElementById("promptOutput").textContent =
            "You did not enter a name.";

    } else {

        document.getElementById("promptOutput").textContent =
            "Welcome " + name + "!";

    }

});