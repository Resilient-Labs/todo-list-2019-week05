document.getElementById("toDoList").addEventListener('submit', pullTask);
document.getElementById("clear").addEventListener('click', clearList);

function pullTask(e) {
    e.preventDefault(); // Prevent form submission

    let taskInput = document.getElementById('task');
    let taskText = taskInput.value; // Get input

    if (taskText === '') {
        alert('Please enter a task');
        return;
    }

    let list = document.getElementById('listItems'); // Target list
    let lineItem = document.createElement('li');
    lineItem.textContent = taskText; // Assign text correctly

    // Add delete button to each task
    let deleteButton = document.createElement('button');
    deleteButton.textContent = '❌';
    deleteButton.addEventListener('click', function() {
        list.removeChild(lineItem);
    });

    lineItem.appendChild(deleteButton);
    list.appendChild(lineItem);

    // Clear input after adding task
    taskInput.value = '';
}

function clearList() {
    document.getElementById('listItems').innerHTML = '';
}
