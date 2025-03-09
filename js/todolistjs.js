//ToDo List
// pseudo code //

//add a task on the to do list 
document.getElementById('addButton').addEventListener('click', addItem);
document.getElementById("TaskList").addEventListener('click', strikeThrough);
let prevent = document.getElementById("toDoListForm").addEventListener('submit', function(event){
  event.preventDefault();
})

function addItem() {
  let pokemon = document.getElementById('inputFormTask').value
  console.log(pokemon)
  prevent;
  const ul = document.getElementById("TaskList")
  const jawn = document.createElement('li')
  jawn.textContent = pokemon;
  ul.appendChild(jawn);
}

// create a strink through function when task is complete 
// .target 
function strikeThrough(event) {
  let listItem = event.target
  console.log(listItem.textContent)
  listItem.classList.toggle('strike')
}

// delete all function when all task is done 
document.querySelector("#deleteButton").addEventListener('click', clear)

function clear(){
  const taskList = document.querySelector("#TaskList")
  taskList.innerHTML = ""
}


