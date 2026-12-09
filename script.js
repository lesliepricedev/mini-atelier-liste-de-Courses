const itemForm = document.querySelector(".item-form");
const itemInput = document.querySelector("#item-input");
let itemCount = document.querySelector(".item-count");
const shoppingList = document.querySelector(".shopping-list");
const clearButton = document.querySelector(".clear-button");



function finalCount() {
    let updateCount = shoppingList.querySelectorAll("li").length;
    itemCount.textContent = updateCount > 1 ? `${updateCount} articles` : `${updateCount} article`;
}

finalCount();

itemForm.addEventListener("submit", (event) => {
    event.preventDefault();
    console.log(itemInput.value);
    if (itemInput.value === "") {
        return;
    }

    const shoppingItem = document.createElement("li");
    shoppingItem.textContent = itemInput.value;
    shoppingList.appendChild(shoppingItem);
    itemInput.value = "";

    finalCount();
    // updateCount = shoppingList.querySelectorAll("li").length;

    // itemCount.textContent = updateCount > 1 ? `${updateCount} articles` : `${updateCount} article`;
});


clearButton.addEventListener("click", () => {
    shoppingList.textContent = "";
   finalCount();
});


