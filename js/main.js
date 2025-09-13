document.querySelector('#clearCompleted').addEventListener('click', clearCompleted)
document.querySelector('#clearAll').addEventListener('click', clearAll)
document.querySelector('h1').addEventListener('click', add)
document.querySelector('p').addEventListener('click', remove)



function add(){
    let val = document.querySelector('input').value
    document.querySelector('p').innerHTML += `<div id="item">${val}</div>`

}
function remove(e){
    e.originalTarget.classList.add('strike')
}

function clearCompleted(){
    let len = document.querySelectorAll('.strike').length
    console.log(len)
    for(let i = 0; i <= len; i++){
        console.log(i, "i")
        document.querySelectorAll('.strike')[i].classList.add('hide')
    }
}

function clearAll(){
    let len = document.querySelectorAll('#item').length
    for(let i = 0; i <= len; i++){
        console.log(i)
        document.querySelectorAll('#item')[i].classList.add('hide')
    }
}