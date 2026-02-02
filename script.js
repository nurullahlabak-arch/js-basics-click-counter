// Select elements
let button = document.getElementById("btn");
let text = document.getElementById("text");

// Add click event
button.addEventListener("click", function() {
    text.textContent = "Button clicked! JavaScript is working 🔥";
});

let count = 0; // this stores number of clicks

button.addEventListener("click", function () {
    count = count + 1;
    text.textContent = "You clicked the button " + count + " times";
});
button.addEventListener("click", function () {
    count++;
    text.textContent = "You clicked the button " + count + " times";
    button.style.backgroundColor = "orange";
    button.style.color = "white";
});
let isOrange = false;

button.addEventListener("click", function () {
    count++;
    text.textContent = "You clicked the button " + count + " times";

    if (isOrange === false) {
        button.style.backgroundColor = "orange";
        button.style.color = "white";
        isOrange = true;
    } else {
        button.style.backgroundColor = "";
        button.style.color = "";
        isOrange = false;
    }
});
let resetBtn = document.getElementById("reset");

resetBtn.addEventListener("click", function () {
    count = 0;
    text.textContent = "Counter reset. Click again!";
});
// let button = document.getElementById("btn");
// let resetBtn = document.getElementById("reset");
// let text = document.getElementById("text");

// let count = 0;

// button.addEventListener("click", function () {
//     count++;

//     text.textContent = "Clicked: " + count + " times";

//     if (count >= 5) {
//         button.style.backgroundColor = "green";
//         button.style.color = "white";
//     }

//     if (count >= 10) {
//         button.textContent = "Enough 😄";
//     }
// });

// resetBtn.addEventListener("click", function () {
//     count = 0;
//     text.textContent = "Clicked: 0 times";
//     button.textContent = "Click Me";
//     button.style.backgroundColor = "";
//     button.style.color = "";
// });


button.addEventListener("click", function () {
    count++;

    // 1️⃣ Show text like: Clicked: 3 times
    text.textContent = "Clicked: " + count + " times";

    // 2️⃣ Turn button green after 5 clicks
    if (count >= 5) {
        button.style.backgroundColor = "green";
        button.style.color = "white";
    }

    // 3️⃣ Change button text after 10 clicks
    if (count >= 10) {
        button.textContent = "Stop clicking 😄";
    }
});