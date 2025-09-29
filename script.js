const itemsInput = document.getElementById("items-input");
const addBtn = document.getElementById("add-btn");
const shoppingList = document.getElementById("shopping-list");

addBtn.addEventListener("click", addItem);

function addItem(){
    const item = itemsInput.value;
    if (item.trim() === "") return;
    const li = document.createElement("li");

    const span = document.createElement("span");
    span.textContent = item;

    const removeBtn = document.createElement("button");
    removeBtn.textContent = "Remove";

    const editBtn = document.createElement("button");
    editBtn.textContent = "Edit";

    li.appendChild(span);
    li.appendChild(removeBtn);
    li.appendChild(editBtn);
    shoppingList.appendChild(li);

    itemsInput.value = "";

    removeBtn.addEventListener("click",removeItem);
    editBtn.addEventListener("click", editItem);

    function removeItem(){
     li.remove();
    }

    function editItem(){
     if(editBtn.textContent =="Edit"){
        const input = document.createElement("input");
        input.type = "text";
        input.value = span.textContent;

        li.insertBefore(input,span);
        li.removeChild(span);

        editBtn.textContent = "Save";
     }else{
       const input = li.querySelector("input");
       const newSpan = document.createElement("span");
       newSpan.textContent = input.value.trim();
       li.insertBefore(newSpan,input);
       li.removeChild(input);

       editBtn.textContent = "Edit"
     }
    }

}