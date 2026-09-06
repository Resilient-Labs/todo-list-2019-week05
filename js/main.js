document.querySelector('#listForm').addEventListener('submit', addToList);
document.querySelector("#deleteAllButton").addEventListener('click', deleteAll);
const listInput = document.querySelector("#lists");
const itemList = document.querySelector("#itemList")

function createListItem(text) {
  const li = document.createElement("li");

  const checkbox = document.createElement("input");
  checkbox.type = "checkbox";

  const taskText = document.createElement("span");
  taskText.textContent = ` ☕ ${text}`;

  const deleteBtn = document.createElement("button");
  deleteBtn.textContent = "x";
  deleteBtn.type = "button";
  deleteBtn.classList.add("delete-btn");

  li.appendChild(checkbox);
  li.appendChild(taskText);
  li.appendChild(deleteBtn);

  return li;
}

function addToList(event) {
  event.preventDefault();

  const item = listInput.value.trim();
  if (item === "") return;

  itemList.appendChild(createListItem(item));
  listInput.value = "";
  listInput.focus();
}

itemList.addEventListener("click", function (event) {
  const target = event.target;

  if (target.type === "checkbox") {
    const taskText = target.nextElementSibling;
    taskText.classList.toggle("completed", target.checked);
  }

  if (target.classList.contains("delete-btn")) {
    target.closest("li").remove();
  }
});

function deleteAll() {
    itemList.innerHTML = "";
  }
