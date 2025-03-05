document.addEventListener('DOMContentLoaded', () => {
    const todoInput = document.getElementById('todoInput');
    const todoList = document.querySelector('#todos ul');
    const addButton = document.getElementById('addItem');

    let todos = loadTodos();

    addButton.addEventListener('click', () => {
        const task = todoInput.value.trim();
        if (task) {
            const taskId = Date.now().toString();
            todos[taskId] = { task, done: false };
            saveTodos();
            renderTodos();
            todoInput.value = '';
        }
    });

    function renderTodos() {
        todoList.innerHTML = '';
        for (const [id, todo] of Object.entries(todos)) {
            const li = document.createElement('li');
            li.innerHTML = `
                <input type="checkbox" class="${todo.done ? 'done' : ''}" id="isDone" ${todo.done ? 'checked' : ''} data-id="${id}">
                <span>${todo.task}</span>
                <button id="removeItem" data-id="${id}">x</button>
            `;
            todoList.appendChild(li);
        }
    }

    todoList.addEventListener('change', (e) => {
        if (e.target.id === 'isDone') {
            const taskId = e.target.getAttribute('data-id');
            todos[taskId].done = e.target.checked;
            saveTodos();
        }
    });

    todoList.addEventListener('click', (e) => {
        if (e.target.id === 'removeItem') {
            const taskId = e.target.getAttribute('data-id');
            delete todos[taskId];
            saveTodos();
            renderTodos();
        }
        if (e.target.id === 'isDone') {
            const span = e.target.nextElementSibling;
            const taskId = e.target.getAttribute('data-id');
            todos[taskId].done = e.target.checked;
            saveTodos();
            span.classList.toggle('done');
        }
    });

    function saveTodos() {
        const now = new Date().getTime();
        const expiry = now + 24 * 60 * 60 * 1000;
        localStorage.setItem('todos', JSON.stringify({ todos, expiry }));
    }

    function loadTodos() {
        const storedData = localStorage.getItem('todos');
        if (storedData) {
            const { todos, expiry } = JSON.parse(storedData);
            const now = new Date().getTime();
            if (now < expiry) {
                return todos;
            } else {
                localStorage.removeItem('todos');
            }
        }
        return {};
    }

    renderTodos();
});
