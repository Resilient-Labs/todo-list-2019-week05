# ✅ To Do List
A simple to-do list app built with vanilla HTML, CSS, and JavaScript. Type a task, add it to the list, check it off when it's done, or delete it.

![To Do List screenshot](assets/homescreen.png)

## Features
- Add tasks with a text input and an add button
- Input validation: an alert appears if you try to add an empty task
- Check off tasks with a checkbox
- Delete tasks with a delete icon next to each one
- The task list updates instantly every time you add or remove a task

## Technologies Used
- **HTML5:** semantic structure (`header`, `main`, `section`)
- **CSS3:** layout and styling
- **normalize.css:** consistent styles across browsers
- **JavaScript (vanilla):** stores tasks in an array and renders them to the DOM with template literals
- **Google Material Symbols:** icons for the add and delete buttons

## How It Works
1. The user types a task and clicks the add button.
2. The task is saved in an array.
3. The list is re-rendered from the array, showing a checkbox, the task text, and a delete icon for each item.
4. Deleting a task removes it from the array and the list is rendered again.

## Getting Started
No build step or dependencies needed.

## What I Learned
- Selecting and manipulating DOM elements
- Handling click events and reading user input
- Rendering dynamic HTML with template literals
- Planning a feature list in comments before coding

## Future Improvements
- Save tasks with `localStorage` so they persist after refreshing
- Add tasks with the Enter key
- Edit existing tasks
- Keep completed tasks checked after adding or deleting other tasks
- Filter tasks (all, active, completed)

## Live Demo
[View Demo](https://clauya.github.io/todo-list-2026-week05/)