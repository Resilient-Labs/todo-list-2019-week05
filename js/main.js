//Input, Add Button, Task List  - Finds the HTML Elements
const taskInput = document.querySelector('#taskInput');
const addButton = document.querySelector('#addButton');
const taskList = document.querySelector('#taskList');
const deleteCompleteButton = document.querySelector('#deleteCompleteButton');


//Add task when the Add Task Button is clicked
addButton.addEventListener('click', addTask)


function addTask() { 
    const taskText = taskInput.value.trim(); 

    if (taskText === "") { 
        alert("Please enter a task!");
        return;
    }

//create list item
const li = document.createElement('li');

//Check box for each task be clicked/selected
const checkbox = document.createElement('input');
checkbox.type = 'checkbox';

//Text for tasks
const taskSpan = document.createElement('span');
taskSpan.textContent = taskText;

//Delete Button for each individual task
const deleteButton = document.createElement('button');
deleteButton.textContent ='Delete';

//Check or uncheck task
checkbox.addEventListener('change',function() { 
    if (checkbox.checked) { 
        taskSpan.style.textDecoration = 'line-through'
    } else { 
        taskSpan.style.textDecoration = 'none';
    }
});

//Delete individual task 
deleteButton.addEventListener('click', function() { 
    const confirmDelete = confirm(
        "Are you sure you want to delete this task?"
    );
    if (confirmDelete) { 
        li.remove();
    }
});


//Add checkbox, text, and delete button to the list items
li.appendChild(checkbox);
li.appendChild(taskSpan);
li.appendChild(deleteButton);

//Add task to task list
taskList.appendChild(li)

taskInput.value = "";
}

//___________________________________________________________________
//Delete ALL completed tasks 
deleteCompleteButton.addEventListener('click', function() { 
    const completedTasks = taskList.querySelectorAll( 
        'input[type="checkbox"]:checked'
    );

    
    //Check for completed tasks (selected to be deleted)
    if (completedTasks.length === 0) { 
        alert("There are no completed tasks to delete.")
        return; 
    }

    //Ask for confirmation to delete
    const confirmDelete =confirm(
        "Are you sure you want to deleted all completed tasks?"
    );

    if (confirmDelete) { 
        completedTasks.forEach(function(checkbox) { 
            checkbox.closest('li').remove();
        });
    }
});

//Issues 
//Unable to deleted all selected/completed