// create the variables needed in multiple functions
const itemButton = document.getElementById("item_button");
const mainList = document.getElementById("main_list");
const placeHolder = document.getElementById("placeholder");
const productList = document.getElementById("product_list");
const productPlaceHolder = document.getElementById("product_placeholder");

// function to add the next item when you click enter after typing it
async function addNextItem(){
    // get the inputed text
    let text = document.getElementById("input_item");

    // make a new list item
    const newItem = document.createElement("li");
    const itemType = document.createElement("input");
    const itemLabel = document.createElement("label");
    const textNode = document.createTextNode(text.value);

    // make an edit and remove button
    const removeButton = document.createElement("button");
    const editButton = document.createElement("button");

    // boolean to control the edit button switching from edit to enter
    let editText = true;

    // setting up the remove button, making it a button and actually removing once you click
    removeButton.type = "button";
    removeButton.textContent = "Remove";
    removeButton.addEventListener("click", () => {
        newItem.remove();
        checkList();
    });

    // setting up the edit button, making it a button and changing its text
    editButton.type = "button";
    editButton.textContent = "Edit";
    const tempInput = document.createElement("input");
    tempInput.id = "temp_input";
    

    // making the new item for the list a checkbox and adding it to the label
    itemType.type = "checkbox";
    
    itemLabel.appendChild(itemType);

    // search for products through the api using the inputed text
    const searchResults = await getProduct(textNode.textContent.trim());
    
    console.log("hello", searchResults);
    
    // if item not in catalog add it straight to the list
    if (searchResults["detail"] == "Product(s) not found"){
        if (placeHolder)
                placeHolder.remove()

        itemLabel.append(textNode);

        newItem.appendChild(itemLabel);

        newItem.appendChild(removeButton);
        newItem.appendChild(editButton);

        mainList.appendChild(newItem);
    }

    // call the method to populate the list with the products
    fillProducts(searchResults, newItem, itemLabel, removeButton, editButton);
    
    // call the method to edit the item in the list once clicked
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

// if there are not items in the list add the placeholder back
function checkList(){
    if (mainList.children.length == 0){
        mainList.appendChild(placeHolder)
    }
}

// function to edit items in the list
function editItem(item, label, boolean, inputBox){
    // reset the text in the input box
    if (boolean){
        inputBox.value = label.textContent;
        item.appendChild(inputBox);
    }

    // change the value in the list to the one in typed in the input box
    else {
        let name = inputBox.value;
        label.textContent = name;
        inputBox.value = name;
        inputBox.remove();

        console.log(name);
    }
    
}

// funciton to get the products from the api
async function getProduct(productName){
    // fetch the data from the call using the product name
    const name = productName;
    const response = await fetch(`/api/search?q=${name}`);

    // get the data as a json and return
    const jsonData = await response.json();
    return jsonData;
}

// function to create the list of products
function fillProducts(products){
    // if the placeholder is there remove it
    if (productPlaceHolder)
        productPlaceHolder.remove()

    // if there are products, add them to the list
    if (products.length > 0){
        // remove the older items
        productList.replaceChildren();

        // loop through the items in products and add them to the list similar to the main list
        for (const item of products){
            // for adding the new item
            const newItem = document.createElement("li");
            const addButton = document.createElement("button");
            
            // add button to add the product to the list
            addButton.type = "button";
            addButton.textContent = "Add";
            addButton.addEventListener("click", () => {
                if (placeHolder)
                    placeHolder.remove()

                const newPItem = document.createElement("li");
                const itemType = document.createElement("input");
                const itemLabel = document.createElement("label");
                const textNode = document.createTextNode(item["Product Name"]);

                // make an edit and remove button
                const removeButton = document.createElement("button");
                const editButton = document.createElement("button");

                // boolean to control the edit button switching from edit to enter
                let editText = true;

                // setting up the remove button, making it a button and actually removing once you click
                removeButton.type = "button";
                removeButton.textContent = "Remove";
                removeButton.addEventListener("click", () => {
                    newPItem.remove();
                    checkList();
                });

                // setting up the edit button, making it a button and changing its text
                editButton.type = "button";
                editButton.textContent = "Edit";
                const tempInput = document.createElement("input");
                tempInput.id = "temp_input";
                
                // call the method to edit the item in the list once clicked
                editButton.addEventListener("click", () => {
                    if (editText)
                        editButton.textContent = "Enter";
                    else{
                        editButton.textContent = "Edit";
                        console.log("hello");
                    }
                    
                    editItem(newPItem, textNode, editText, tempInput);
                    
                    editText = !editText;
                });

                // making the new item for the list a checkbox and adding it to the label
                itemType.type = "checkbox";
                
                itemLabel.appendChild(itemType);

                itemLabel.append(textNode);

                newPItem.appendChild(itemLabel);

                newPItem.appendChild(removeButton);
                newPItem.appendChild(editButton);

                mainList.appendChild(newPItem);
                
                /*
                // use the name of the product from the json
                label.append(item["Product Name"]);

                listItem.appendChild(label);

                // add remove and edit buttons like the other items
                listItem.appendChild(removeButton);
                listItem.appendChild(editButton);

                // add it to the main list
                mainList.appendChild(listItem);
                */
            });

            newItem.textContent = item["Product Name"];
            newItem.appendChild(addButton);

            productList.appendChild(newItem);
        }
    }
    else {
        // if products is empty say there are no results
        productList.replaceChildren();
        productPlaceHolder.textContent = "No results found";
        productList.appendChild(productPlaceHolder);
    }
}