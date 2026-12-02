// ****** SELECT ITEMS **********
console.log("smth");

const alertBox = document.querySelector(".alert");
const form = document.querySelector(".grocery-form");
const grocery = document.querySelector("#grocery");
const submitBTN = document.querySelector(".submit-btn");
const container = document.querySelector(".grocery-container");
const list = document.querySelector(".grocery-list");
const clearBTN = document.querySelector(".clear-btn");

let editElement;
let editFlag = false;
let editID = "";

form.addEventListener("submit", addItem);

function addItem(e) {
    e.preventDefault();
    const value = grocery.value;
    console.log("version 2: ", value);
    const id = new Date().getTime(); 

    if (value && !editFlag) {
        console.log("adding");
    } else if (value && editFlag) {
        console.log("editing");
    } else {
        displayAlert("Будь ласка, введіть значення", "danger");
    }
}
// edit option

// ****** EVENT LISTENERS **********

// ****** FUNCTIONS **********
function displayAlert(text, action) {
    alertBox.textContent = text;
    alertBox.classList.add(`alert-${action}`);
    setTimeout(function () {
        alertBox.textContent = "";
        alertBox.classList.remove(`alert-${action}`);
    }, 1500);
}
// ****** LOCAL STORAGE ********** (про це ще буде лекція!)

// ****** SETUP ITEMS **********
