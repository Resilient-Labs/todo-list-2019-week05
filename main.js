// a way of adding tasks: ul.innerHTML = `${task}`;
//Got some help/idea of where to start from Meryem
//Make todo list with a button that clears all tasks, a button that clears all completed task and a button to add new tasks

// Have js that detects when someone presses the  submit button to create a new task when text is inputed

//unfinished line code line directly below
// document.querySelector('#submitButton').addEventListener('click'){ 
//     addTask()
// }




//some of the following code from reddit comment
function addTask(){
    let taskInfo = document.querySelector('#taskInput').value; 
    console.log(taskInfo)
    let ul = document.querySelector('ul');
    const li = document.createElement('li');
    ul.appendChild(li);
    const checkBox = document.createElement('input');
    checkBox.setAttribute('type','checkbox' );
    checkBox.setAttribute('name','checkbox' );
    li.appendChild(checkBox);
    li.innerHTML += taskInfo;
    // ul.appendChild(li);
    // const checkBox = document.createElement('input')
    // checkBox.setAttribute('type','checkbox' )
    
} 

//some code from MDN or different website 
function clearAllTasks(){
    // const parent = document.querySelector("ul");
    // const child = document.querySelectorAll("li");
    // parent.removeChild(child);
    const element = document.querySelector("ul");
    element.innerHTML = "";
}

//erase only marked complete tasks
function clearCompletedTasks(){
    // console.log("think how to mark completed text tomorrow")
    // const listedItems = document.querySelectorAll('li');
    const checkBox = document.querySelectorAll('input[type = "checkbox"]');
    for( let i = 0; i< checkBox.length; i++ ){
        //go through lis and if they are checked in checkbox, erase them
        if ( checkBox[i].checked == true ){
             console.log(checkBox[i])
             const parentElement = checkBox[i].parentElement;
             parentElement.style.display="none";

        }
        // console.log(listedItems[i])
    }
}

//tried a bunch of stuff and changed the code around for this last function so it doesnt look like how it used to and cant really go back. But it works, now just need to style it.

//can reference each listed item. Need to find out if a li is checked or not. Then add if statement that deletes the item if its checked.
//Big shout out to  Cory Rahman (a mentor) for the help!! 