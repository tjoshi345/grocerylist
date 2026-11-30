const itemButton = document.getElementById("item_button");
const mainList = document.getElementById("main_list");
const placeHolder = document.getElementById("placeholder");
const productList = document.getElementById("product_list");
const productPlaceHolder = document.getElementById("product_placeholder");

async function addNextItem(){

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
    

    itemType.type = "checkbox";
    
    itemLabel.appendChild(itemType);

    const searchResults = await getProduct(textNode.textContent.trim());
    
    console.log("hello", searchResults);
    if (searchResults["detail"] == "Product(s) not found"){
        if (placeHolder)
                placeHolder.remove()

        itemLabel.append(textNode);

        newItem.appendChild(itemLabel);

        newItem.appendChild(removeButton);
        newItem.appendChild(editButton);

        mainList.appendChild(newItem);
    }

    fillProducts(searchResults, newItem, itemLabel, removeButton, editButton);
    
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

function fillProducts(products, listItem, label, removeButton, editButton){
    if (productPlaceHolder)
        productPlaceHolder.remove()

    if (products.length > 0){
        productList.replaceChildren();
        for (const item of products){
            const newItem = document.createElement("li");
            const addButton = document.createElement("button");

            addButton.type = "button";
            addButton.textContent = "Add";
            addButton.addEventListener("click", () => {
                if (placeHolder)
                    placeHolder.remove()

                label.append(item["Product Name"]);

                listItem.appendChild(label);

                listItem.appendChild(removeButton);
                listItem.appendChild(editButton);

                mainList.appendChild(listItem);
            });

            newItem.textContent = item["Product Name"];
            newItem.appendChild(addButton);

            productList.appendChild(newItem);
        }
    }
    else {
        productList.replaceChildren();
        productPlaceHolder.textContent = "No results found";
        productList.appendChild(productPlaceHolder);
    }
}

function addItem(){

}