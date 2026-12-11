document.querySelector('#addi').addEventListener('click', list)
function list() {
    const entry = document.getElementById('text').value
    if (entry === "") {
        alert('WRITE SOMETHING IN THE BOX')
    }
    else {

        const unOrderedList = document.createElement('li')
        const checkBox = document.createElement('input')

        document.querySelector('#unlist').appendChild(unOrderedList)

        unOrderedList.innerText = entry
        document.getElementById('text').value = ''

        checkBox.type = 'checkbox'
        unOrderedList.prepend(checkBox)

        checkBox.addEventListener('click', function () {
            if (checkBox.checked) {
                unOrderedList.style.textDecoration = 'line-through'
            }
            else {
                unOrderedList.style.textDecoration = 'none'
            }

        })

    }
}

document.querySelector('#clear').addEventListener('click', gone)
function gone() {
    const lists = document.querySelector('#unlist')
    lists.innerHTML = ''


}



