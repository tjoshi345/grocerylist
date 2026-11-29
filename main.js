const itemButton = document.getElementById("item_button");
const mainList = document.getElementById("main_list");

function addNextItem(){
    let text = document.getElementById("input_item");

    const newItem = document.createElement("li");
    newItem.textContent = text.value;
    mainList.appendChild(newItem);
}