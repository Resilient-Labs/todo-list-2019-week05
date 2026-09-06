// We need to be able to
// Enter tasks

//HTML
// add a button - add task
// input a task

//JS
// take input task - use query selector to append
let newTask = document.getElementById("new-task")
let addButton = document.getElementById("create-task")
let todo_list = document.getElementById('todo-list')


document.querySelector('#create-task').addEventListener('click', printTask)

function printTask() {
    let task = newTask.value.trim();

    //create new li
    let li = document.createElement('li')

    //checkbox next
    let checkbox = document.createElement('input');
    checkbox.type = 'checkbox';
    checkbox.className = 'task-checkbox';

    //make the text a span so we can style it in css
    // create the space
    let taskText = document.createElement('span');
    // fill space with the task from in the beginning of the function
    taskText.innerText = task;
    // assign it to the class 'task-text' to style it later
    taskText.className = 'task-text';
    
    // make the checkbox active (event listener) so it can be assigned a strikethrough
    checkbox.addEventListener('change', function () {
        // if the box is checked, add the contents of the line to a list called completed, we will style the completed list to have a strikethrough
        if (checkbox.checked) {
            li.classList.add('completed');
        } else {
            li.classList.remove('completed');
        }
    });

    // move the checkbox an text inside the li when add to the list
    //appendChild inserts an element as the last child of the parent element
    li.appendChild(checkbox);
    li.appendChild(taskText);
    todo_list.appendChild(li);

    newTask.value = "";
}

document.querySelector('#delete-task').addEventListener('click', deleteTask)

function deleteTask() {
    //
    todo_list.innerHTML = "";
}