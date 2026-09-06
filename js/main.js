document.querySelector('#listForm').addEventListener('submit', addToList);
const listInput = document.querySelector("#lists");
const itemList = document.querySelector("#itemList")

function addToList(event) {
    event.preventDefault();

    const item = listInput.value 

    if (item === "") {
        return;
    }


    const newListItem = document.createElement("li");

    const checkbox = document.createElement("input");
    checkbox.type = "checkbox";

    
    const taskText = document.createElement("span");
    taskText.textContent = ` ☕ ${item}`;

    const deleteBtn = document.createElement("button");
    deleteBtn.textContent = "Delete";
    deleteBtn.type = "button";
    deleteBtn.classList.add("delete-btn");

    
    newListItem.appendChild(checkbox);
    newListItem.appendChild(taskText);
    newListItem.appendChild(deleteBtn);

   
    itemList.appendChild(newListItem);

    
    listInput.value = "";

}
itemList.addEventListener("click", function(event) {
  const target = event.target;

  if (target.type === "checkbox") {
    const taskText = target.nextElementSibling;
    taskText.classList.toggle("completed", target.checked);
  }


  itemList.addEventListener("click", function(event) {
    const target = event.target;

    if (target.classList.contains("delete-btn")) {
    target.closest("li").remove();
  } 
});})
