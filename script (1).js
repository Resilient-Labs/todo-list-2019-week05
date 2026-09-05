// user selects a date from calendar
//user slects a tim e
// user clicks the + button
// that date and time  is display in the h1
// user enters a task 
// the task is displayed
//user can edit or delete task.

let editingTask = null
let editingTaskText = null
document.querySelector('#submit').addEventListener('click', showDateAndTime)

function showDateAndTime() {

  let date = document.querySelector('#date').value
  let time = document.querySelector('#time').value
 
  document.querySelector('#dateAndTime').innerText = date + ' ' + time
}
//DO RESERCH ON WHY TIME AND DATE  IS IN MILITARY TIME ?

document.querySelector('#addTask').addEventListener('click', addTask)

function addTask() {

  let task = document.querySelector('#taskInput').value

if (editingTask !== null) {

    editingTaskText.innerText = document.querySelector('#taskInput').value

    editingTask = null
    editingTaskText = null
// NULL HELPS MY EDIT BUTTON CODE RESET IDK WHY IY GOES AT THE TOP??
    document.querySelector('#taskInput').value = ''

    return
  }


  let newTask = document.createElement('li')
  let taskText = document.createElement('span')

 taskText.innerText = task
  newTask.appendChild(taskText) // THIS PUTS AN ELEMENT INSIDE OF AN ELEMENT BECAUSE THE PARENT ELEMENT IS THE UL SO THIS TARGEYS THE LI


  let clearButton = document.createElement('button')

      clearButton.innerText = 'Clear'

  newTask.appendChild(clearButton)
clearButton.addEventListener('click', clearTask)


  function clearTask() {
    newTask.remove() // THIS REMOVES MY ORGINAL TASK PUT IN
  }


  let editButton = document.createElement('button')

  editButton.innerText = 'Edit'
 newTask.appendChild(editButton)
editButton.addEventListener('click', editTask)

function editTask() {

    document.querySelector('#taskInput').value = taskText.innerText
 editingTask = newTask
    editingTaskText = taskText
  }


  document.querySelector('#tasks').appendChild(newTask) // THIS HELPS CLEAR OLD TAK SO THAT THE NEW TASK IS JUST DISPLAYED
document.querySelector('#taskInput').value = ''




 let completeButton = document.createElement('button')


completeButton.innerText = 'Completed'
newTask.appendChild(completeButton)
completeButton.addEventListener('click', completeTask)

function completeTask() {
taskText.style.textDecoration = 'line-through'

}
}



