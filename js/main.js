//  need an input and a submit button inside a form
//  then i need a space where each item on the list is being added
//  then i need a button that will clear the list

                //Extra (not necessary)
                    //  if i wanna check off an item, have a line go through it using css/styling (after clicking a button)
                    //  each list will have checkbox or trash icon to delete a particular item-->


// create an event listener for the submit button, which connects to a function
    //the function will add whatever the person writes in the input button
//create an event listener for the clear button
    //the function will delete everything

document.querySelector('#submit').addEventListener('click', addListItem)
document.querySelector('#clear').addEventListener('click', clearList)

function addListItem(){

    let text = document.querySelector('#addSomething').value

    if (text !== "") {
            let listItem = document.createElement('li');
            listItem.innerText = text
            document.querySelector('#toDoList').appendChild(listItem);
            document.querySelector('#addSomething').value = '';
    }
}

function clearList(){
    document.querySelector('#toDoList').innerHTML = '';
}


// if(document.querySelector('#listItem1').containssomething){
    //     text = document.querySelector('#listItem2').innerText
    // }
