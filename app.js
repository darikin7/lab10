// ****** SELECT ITEMS **********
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
    const id = new Date().getTime(); 

    if (value && !editFlag) {
        createListItem(id, value);
        addToLocalStorage(id, value);
        container.classList.add("show-container");
        displayAlert("Елемент додано", "success");
        setBackToDefault();
    } else if (value && editFlag) {
        editElement.querySelector(".title").textContent = value;
        editLocalStorage(editID, value);
        displayAlert("Зміни збережено", "success");
        setBackToDefault();
    } else {
        displayAlert("Будь ласка, введіть значення", "danger");
    }
}
// edit option

// ****** EVENT LISTENERS **********
list.addEventListener("click", function(e) {
    const deleteBtn = e.target.closest(".delete-btn");
    const editBtn = e.target.closest(".edit-btn");

    if (deleteBtn) {
        deleteItem(e);
    } else if (editBtn) {
        editElement = e.target.closest(".grocery-item");
        grocery.value = editElement.querySelector(".title").textContent;
        editFlag = true;
        editID = editElement.dataset.id;
        submitBTN.textContent = "Редагувати";
    }
})

clearBTN.addEventListener("click", clearItems);

// ****** FUNCTIONS **********
function displayAlert(text, action) {
    alertBox.textContent = text;
    alertBox.classList.add(`alert-${action}`);
    setTimeout(function () {
        alertBox.textContent = "";
        alertBox.classList.remove(`alert-${action}`);
    }, 1500);
}

function setBackToDefault() {
    grocery.value = "";
    editFlag = false;
    editID = "";
    submitBTN.textContent = "Додати";
}

function deleteItem(e) {
    const element = e.target.closest(".grocery-item");
    const id = element.dataset.id;
    removeFromLocalStorage(id);
    element.remove();
    displayAlert("Елемент видалено", "danger");
    if (list.children.length === 0) {
        container.classList.remove("show-container");
    }
    if (editFlag && editID === id) {
        setBackToDefault();
    }
}

function clearItems() {
    list.innerHTML = "";
    container.classList.remove("show-container");
    displayAlert("Список очищено", "danger");
    setBackToDefault();
    localStorage.removeItem("list");
}

function createListItem(id, value) {
    const element = document.createElement("article");
    element.setAttribute("data-id", id);
    element.classList.add("grocery-item");
    element.innerHTML =  `
    <p class='title'></p>
    <div class = 'btn-container'>
    <button type="button" class='edit-btn'>
    <i class = 'fas fa-edit'></i>
    </button>
    <button type="button" class='delete-btn'>
    <i class = 'fas fa-trash'></i>
    </button>
    </div>
    `;
    element.querySelector(".title").textContent = value;
    list.append(element);

}

function setupItems() {
    let items = getLocalStorage();
    if (items.length > 0) {
        items.forEach(function(item) {
            createListItem(item.id, item.value);
        });
        container.classList.add("show-container");
    }
}
// ****** LOCAL STORAGE ********** (про це ще буде лекція!)
function addToLocalStorage(id, value) {
    const grocery = {id, value};
    let items = getLocalStorage();
    items.push(grocery);
    localStorage.setItem("list", JSON.stringify(items));
}

function getLocalStorage() {
    return localStorage.getItem("list") ? JSON.parse(localStorage.getItem("list")) : [];
}

function removeFromLocalStorage(id) {
    let items = getLocalStorage();
    items = items.filter(function(item) {
        return String(item.id) !== String(id);
    });
    localStorage.setItem("list", JSON.stringify(items));
}

function editLocalStorage(id, value) {
    let items = getLocalStorage();
    items = items.map(function(item) {
        if (String(item.id) === String(id)) {
            item.value = value;
        }
        return item;
    });
    localStorage.setItem("list", JSON.stringify(items));
}
// ****** SETUP ITEMS **********
setupItems();