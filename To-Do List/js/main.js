console.log(5*4);

let btnDo = document.querySelector('.dobut');
btnDo.addEventListener('click', run1);

let btnDelay = document.querySelector('.delaybut');
btnDelay.addEventListener('click', run2);

let btnDelegate = document.querySelector('.delegatebut');
btnDelegate.addEventListener('click', run3);


let btnDelete = document.querySelector('.deletebut');
btnDelete.addEventListener('click', run4);


let btnclearCheck1 = document.getElementById('clearchecked1');
btnclearCheck1.addEventListener ('click', clearcheck1);

const inputBox = document.getElementById("submittask")
console.log(inputBox);



function run1 () {
    if(inputBox.value === ""){
        alert('Make sure to add your task!');
    }else{
        let listContainer = document.getElementById("docheck");
        let li = document.createElement("li");
       let newCheckBoxID = 'checkbox_' + li.innerHTML;
        let newCheckBox = document.createElement("INPUT");
        newCheckBox.setAttribute("type", "checkbox");
        newCheckBox.setAttribute("id", newCheckBoxID);
        newCheckBox.setAttribute("class", 'item');
        li.innerHTML = inputBox.value;
        listContainer.appendChild(li);
        li.appendChild(newCheckBox);
        console.log(document.querySelector("#docheck"));
    }
}

function clearcheck1 () {
    console.log('banana');
    const childCheckboxes = document.querySelectorAll("#docheck li");
    console.log(childCheckboxes);
    let list = document.querySelector('#docheck');
    for(let i = 0; i<=childCheckboxes.length; i++){
       console.log(childCheckboxes.innerHTML);
        if (childCheckboxes[i].querySelector('input[type="checkbox"]').checked) childCheckboxes[i].remove();
    }
    
    document.querySelector('#docheck').replaceChildren(childCheckboxes);
}



function run2 () {
    console.log('buttons');
    if(inputBox.value === ""){
        alert('Make sure to add your task!');
    }else{
        let listContainer = document.getElementById("delaycheck");
        let li = document.createElement("li");
       li.innerHTML = inputBox.value;
       listContainer.appendChild(li);
       let newCheckBoxID = 'checkbox_' + li.innerHTML;
        let newCheckBox = document.createElement("INPUT");
        newCheckBox.setAttribute("type", "checkbox");
        newCheckBox.setAttribute("id", newCheckBoxID);
        newCheckBox.setAttribute("class", 'item');
        li.appendChild(newCheckBox);
    }
}

function run3 () {

}


function run4 () {

}

//What Do I Need To Do//
/*
Create an event listener for all of the buttons
Find a way to have an li checklist item be created inside their boxes and send them there
Add event listeners to each container button
Find a way to have event listener identify checked items and clear them
Find a way for event listener to clear all
Find a way for an additional input to pop up when you hit delegate

/*
clear checked = clear ones that have a check mark next to them
document.querySelectorAll('input[type="checkbox"]') - do something to target just the container 
removeChild & target all who are checked



const checkedChildCheckboxes = document.querySelectorAll("#parentContainer input[type='checkbox']:checked");
*/