const itemButton = document.getElementById("item_button");
const mainList = document.getElementById("main_list");
const placeHolder = document.getElementById("placeholder");

async function addNextItem(){
    if (placeHolder)
        placeHolder.remove()

    let text = document.getElementById("input_item");

    const newItem = document.createElement("li");
    const itemType = document.createElement("input");
    const itemLabel = document.createElement("label");
    const textNode = document.createTextNode(text.value);

    const removeButton = document.createElement("button");
    const editButton = document.createElement("button");

    let editText = true;

    removeButton.type = "button";
    removeButton.textContent = "Remove";
    removeButton.addEventListener("click", () => {
        newItem.remove();
        checkList();
    });

    editButton.type = "button";
    editButton.textContent = "Edit";
    const tempInput = document.createElement("input");
    tempInput.id = "temp_input";
    editButton.addEventListener("click", () => {
        if (editText)
            editButton.textContent = "Enter";
        else{
            editButton.textContent = "Edit";
            console.log("hello");
        }
        
        editItem(newItem, textNode, editText, tempInput);
        
        editText = !editText;
    });

    itemType.type = "checkbox";
    
    itemLabel.appendChild(itemType);
    itemLabel.append(textNode);
    newItem.appendChild(itemLabel);

    newItem.appendChild(removeButton);
    newItem.appendChild(editButton);

    mainList.appendChild(newItem);

    const searchResults = await getProduct(textNode.textContent.trim());
    console.log(searchResults);

}

function checkList(){
    if (mainList.children.length == 0){
        mainList.appendChild(placeHolder)
    }
}

function editItem(item, label, boolean, inputBox){
    if (boolean){
        inputBox.value = label.textContent;
        item.appendChild(inputBox);
    }

    else {
        let name = inputBox.value;
        label.textContent = name;
        inputBox.value = name;
        inputBox.remove();

        console.log(name);
    }
    
}

async function getProduct(productName){
    const name = productName;
    const response = await fetch(`/api/search?q=${name}`);

    const jsonData = await response.json();
    return jsonData;
}