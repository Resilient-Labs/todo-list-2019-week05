//User enter text and click a button
    //add event listener that calls function that adds list
//function ToDoList
    //get user input  
    // create li
    //add text to li
    // create ul in html
    //append li to list element
//user text added to list

document.querySelector('#button').addEventListener('click', addTodo)
document.querySelector('#button2').addEventListener('click', clearList)

document.querySelector('li').addEventListener('click', lineThrough)

function addTodo() {

    let titleInput = document.getElementById('title').value

    if (titleInput === "") {
        alert("Please add something before pressing enter")
    } else {
        const ul = document.getElementById('list') // Get the ul element
        const li = document.createElement('li') // Create a new li element
        const text = document.createTextNode(titleInput) // Create a text node
        li.appendChild(text) // Append the text node to the li
        ul.appendChild(li)// Append the li to the ul  
        //empty input after adding item to list
        document.querySelector('#title').value = ""


    }
   
}
//User can clear list
function clearList(){
    const ul = document.getElementById('list')
    ul.innerHTML = ''
    }
//this is an attempt to get the list item to be crossed out upon clicking the list item
function lineThrough() {
    document.querySelector('#list').classList.toggle('lineThrough')

}