//user can enter text then click the enter button
// let newTask = document.querySelector('#addItem')

  //add eventlistener that calls add to list
document.querySelector("#addItem").addEventListener('click', addToList);
document.querySelector("#done").addEventListener('click', checkDone);
document.querySelector("#clearItem").addEventListener('click', clearItem);

//function addToList
function addToList(){
  let typeText = document.querySelector("#text").value;
  let li = document.createElement("li");
  let ul = document.querySelector("#theList"); 
 
  //if the user does type anything in and just inserts a spacebar I dont want them to be able to add it to the list.

  li.textContent += typeText; 
  ul.appendChild(li);
  li.addEventListener("click", function(){
    li.style.textDecoration = "line-through"; 
  })  
  }
