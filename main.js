//started working on this after watching the youtube video: https://www.youtube.com/watch?v=G0jO8kUrg-I 

const inputBox  = document.getElementById("input");
const listItems = document.getElementById("lsts");
const completedBtn = document.getElementById("completedBtn");

let showCompletedOnly = false;//with help from google AI overview
// add to list
function addTask(){
  
  const text = inputBox.value.trim(); //reference from https://stackoverflow.com/questions/66281095/triming-an-input-field. 
  // the additional space a user might add when entering data is removed through .trim() method
  if (text === ""){
      alert("Write something!");
  } else {
      const ul = document.querySelector("ul");
      const li = document.createElement("li");
      //reference from the JavaScript DOM crash course (part 3 and part 4: final project)

      li.appendChild(document.createTextNode(text)); 

      // add a delete × you can click; got help from https://stackoverflow.com/questions/63845718/how-to-store-values-of-visible-li-elements-in-javascript
      const x = document.createElement("span");
      x.innerHTML = "\u00d7"; //multiplication sign used as a delete icon
      li.appendChild(x);

      ul.appendChild(li);
      applyFilter(); // respect current filter after adding
  }
  inputBox.value = "";
  inputBox.focus();
}

listItems.addEventListener("click", function(e){ //reference from the JavaScript DOM crash course (part 3, part 4)
    if (e.target.tagName === "LI"){//got most of this part from https://www.youtube.com/watch?v=G0jO8kUrg-I 
        e.target.classList.toggle("completed");
        applyFilter(); // will hide/show immediately if filter is on
    } else if (e.target.tagName === "SPAN"){
        e.target.parentElement.remove();
    }
}, false);

// clear all
function clearAll(){
  listItems.innerHTML = "";
}

// to clear only completed, we call clearDisplay)
//inspo from the traversy media JS DOM course 
function clearDisplay(){
  const completedItems = listItems.querySelectorAll('completed');
  completedItems.forEach(item => item.remove());
}

function toggleCompletedView(){
  showCompletedOnly = !showCompletedOnly;
  completedBtn.textContent = showCompletedOnly ? "Show All" : "Completed";
  applyFilter();
}

// apply filter to all items: hide/show list items
//applied a few things regarding removing completed tasks I learned
//through the JavaScript DOM crash course
function applyFilter(){
  const items = listItems.querySelectorAll('li');
  items.forEach(li => {
    if (!showCompletedOnly){
      li.style.display = ""; //shows everything
    } else {
      li.style.display = li.classCompleted.contains('completed') ? "" : "none";
    }
  });
}

//applied what I learned about events and parameter e from the Youtube JavaScript
//crash course and the final project videos on Traversy Media
inputBox.addEventListener('keydown', (e) => {
  if (e.key === 'Enter') addTask();
});

