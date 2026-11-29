const itemButton = document.getElementById("item_button");
const mainList = document.getElementById("main_list");
const placeHolder = document.getElementById("placeholder");

function addNextItem(){
    if (placeHolder)
        placeHolder.remove()

    let text = document.getElementById("input_item");

    const newItem = document.createElement("li");
    const itemType = document.createElement("input");
    const itemLabel = document.createElement("label");

    const removeButton = document.createElement("button");
    removeButton.type = "button";
    removeButton.textContent = "Remove";
    removeButton.addEventListener("click", () => {
        newItem.remove();
        checkList();
    });

    itemType.type = "checkbox";
    
    itemLabel.appendChild(itemType);
    itemLabel.append(text.value);
    newItem.appendChild(itemLabel);
    newItem.appendChild(removeButton);

    mainList.appendChild(newItem);

}

function checkList(){
    if (mainList.children.length == 0){
        mainList.appendChild(placeHolder)
    }
}