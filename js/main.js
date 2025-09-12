//hide list items
//click ADD ITEM
//instantiate first line
//Add item checks the state of the table?
//if locates the last item in the list and instantiates a new line underneath?
//docmument.createElement(), define a list element and then create it?
//createElement creates a reference, but you then need to append it to instantiate it?

const gridContainer = document.getElementById('myGrid');
const numberColumn = document.getElementById('numCol');
const checkBoxColumn = document.getElementById('lftCol');
const contentColumn = document.getElementById('contCol');

const addRow = document.getElementById('addItButt');
const clearAll = document.getElementById('clearAllButt');
const clearCompleted = document.getElementById('clearCompButt');

let rowCount = 1;


//-----Add Item Button Functionality-----------
addRow.addEventListener('click', ()=>{
    rowCount++;

    //-----Number Column------------
    const numCol = document.createElement('div');
    numCol.className = 'numberCol';
    numCol.id = `numCol-${rowCount}`;
    const numSpan = document.createElement('span');
    numSpan.className = 'numColOut';
    numSpan.textContent = rowCount;
    numCol.appendChild(numSpan);

    //-----Checkbox Column-----------
    const leftCol = document.createElement('div');
    leftCol.className = 'leftColumn';
    leftCol.id = `leftCol-${rowCount}`;
    const checkbox = document.createElement("input");
    checkbox.type = 'checkbox';
    checkbox.className = 'checkBox';
    checkbox.id = `checkBox-${rowCount}`;
    leftCol.appendChild(checkbox);

    //-----Content Column-----------
    const contentCol = document.createElement('div');
    contentCol.className = 'contentColumn';
    contentCol.id = `contentCol-${rowCount}`;
    const input = document.createElement('input');
    input.type = 'text';
    input.placeholder = 'Add ToDo Content';
    input.size = 50;
    input.className = 'inputBox';
    input.id = `input=${rowCount}`;
    contentCol.appendChild(input);


    //-----Actually create the row-----------
    gridContainer.appendChild(numCol);
    gridContainer.appendChild(leftCol);
    gridContainer.appendChild(contentCol);

    if(rowCount > 1){
    console.log(rowCount);
}
});

//-----Clear All Button Functionality-----------

clearAll.addEventListener('click', ()=>{
    // console.log('clear all');
    while (gridContainer.children.length > 3){
        gridContainer.removeChild(gridContainer.lastChild);
    }

    rowCount = 1;


})

//-----Clear Completed Button Functionality-----------
clearCompleted.addEventListener('click', ()=>{
    
    const checkBoxes = gridContainer.querySelectorAll('.checkBox');

    checkBoxes.forEach((checkbox) =>{

        if(checkbox.checked){
            const leftCol = checkbox.parentElement;

            const leftColIndex = Array.from(gridContainer.children).indexOf(leftCol);

            const numCol = gridContainer.children[leftColIndex - 1];
            const contCol = gridContainer.children[leftColIndex + 1];

            gridContainer.removeChild(numCol);
            gridContainer.removeChild(leftCol);
            gridContainer.removeChild(contCol);
        }
    })

    const numSpans = gridContainer.querySelectorAll('.numberCol', '.numColOut');
    numSpans.forEach((span, i) =>{
        span.textContent = i + 1;
    })
    rowCount = numSpans.length;
})



