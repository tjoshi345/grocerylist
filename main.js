const itemButton = document.getElementById("item_button");
const mainList = document.getElementById("main_list");

function addNextItem(){
    const placeHolder = document.getElementById("placeholder");
    if (placeHolder)
        placeHolder.remove()

    let text = document.getElementById("input_item");

    const newItem = document.createElement("li");
    const itemType = document.createElement("input");
    const itemLabel = document.createElement("label");

    itemType.type = "checkbox";
    
    itemLabel.appendChild(itemType);
    itemLabel.append(text.value);
    newItem.appendChild(itemLabel);

    mainList.appendChild(newItem);


}