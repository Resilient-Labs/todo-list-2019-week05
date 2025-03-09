//ToDo List

// need a form 
// an input is needed to input task
// you will need a submit button
// refresh button (clear list) (strike through when complete )
// trash can near each item 



// ****** //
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


// ****** //
// pseudo code // in class

//user can enter text and click a button
  //add an event Listener calls addToList()

// function addToList
  // get text from input
  //create li
  //add text to li
  // append li to list element (create a ul in html)
  // clear input
// user text added to list 
// a displayed list of all item inputs 



// Selecting id elements from html 
//const taskInput = document.getElementById("task");
//const addButton = document.getElementById("add")
//const deleteButton = document.getElementById("delete");
//const taskList = document.getElementById("taskList")

//function to create a new tasking 
//event listener //taskText for writing
// taskInput makes functions reusable to perform same task 
//tirm will help remove whitespace characters from the begining and end of string




//create a list item (li) - createElement 


// create a checkbox?
// create a strikethrough? // clear task ?
//add a new task to the list ?

//function to delete a task?
