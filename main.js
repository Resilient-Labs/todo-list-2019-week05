const inputBox  = document.getElementById("input");
const listItems = document.getElementById("lists");
const completedBtn = document.getElementById("completedBtn");

let showCompletedOnly = false;

// add to list
function addToList(){
    const text = inputBox.value.trim();
    if (text === ''){
        alert("Write something!");
    } else {
        const ul = document.querySelector('ul');
        const li = document.createElement("li");
        li.appendChild(document.createTextNode(text));

        // add a delete × you can click
        const x = document.createElement("span");
        x.innerHTML = "\u00d7";
        li.appendChild(x);

        ul.appendChild(li);
        applyFilter(); // respect current filter after adding
    }
    inputBox.value = "";
    inputBox.focus();
}


listItems.addEventListener("click", function(e){
    if (e.target.tagName === "li"){
        e.target.classList.toggle("completed");
        applyFilter(); // hide/show immediately if filter is on
    } else if (e.target.tagName === "span"){
        e.target.parentElement.remove();
    }
}, false);

// clear all
function clearAll(){
  listItems.innerHTML = "";
}

// clear only completed, calls clearDisplay)
function clearDisplay(){
  const completedItems = listItems.querySelectorAll('.completed');
  completedItems.forEach(item => item.remove());
}


function toggleCompletedView(){
  showCompletedOnly = !showCompletedOnly;
  completedBtn.textContent = showCompletedOnly ? "Show All" : "Completed";
  applyFilter();
}

// apply current filter to all items
function applyFilter(){
  const items = listItems.querySelectorAll('li');
  items.forEach(li => {
    if (!showCompletedOnly){
      li.style.display = ""; // show everything
    } else {
      li.style.display = li.classList.contains('completed') ? "" : "none";
    }
  });
}

//press Enter to add
inputBox.addEventListener('keydown', (e) => {
  if (e.key === 'Enter') addToList();
});