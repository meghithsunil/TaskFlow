
// =====================================
// TASKFLOW - MAIN APPLICATION
// =====================================

import {
    addTask,
    deleteTask,
    toggleTask,
    editTask
} from "./taskService.js";


import {
    renderTasks,
    setFilter
} from "./ui.js";


import {
    fetchQuote
} from "./quoteService.js";


// =====================================
// DISPLAY CURRENT DATE
// =====================================

const dateElement = document.getElementById("current-date");

dateElement.textContent = new Date().toLocaleDateString(
    "en-IN",
    {
        day: "numeric",
        month: "long",
        year: "numeric"
    }
);


// =====================================
// ADD TASK
// =====================================

const taskForm = document.getElementById("task-form");

const taskInput = document.getElementById("task-input");


taskForm.addEventListener("submit", function(event) {

    event.preventDefault();


    const title = taskInput.value.trim();


    if (title === "") {

        alert("Please enter a task!");

        return;

    }


    addTask(title);


    taskInput.value = "";

    renderTasks();

});


// =====================================
// TASK ACTIONS
// =====================================

const taskList = document.getElementById("task-list");


taskList.addEventListener("click", function(event) {

    const button = event.target.closest("button");


    if (!button || !taskList.contains(button)) {
        return;
    }


    const id = Number(button.dataset.id);

    const action = button.dataset.action;


    // DELETE

    if (action === "delete") {

        const confirmDelete = confirm(
            "Are you sure you want to delete this task?"
        );

        if (confirmDelete) {
            deleteTask(id);
        }

    }


    // COMPLETE / UNDO

    else if (action === "toggle") {

        toggleTask(id);

    }


    // EDIT

    else if (action === "edit") {

        const currentTitle = button
            .closest(".task-item")
            .querySelector(".task-title")
            .textContent;


        const newTitle = prompt(
            "Edit your task:",
            currentTitle
        );


        if (newTitle !== null && newTitle.trim() !== "") {

            editTask(id, newTitle.trim());

        }

    }


    renderTasks();

});


// =====================================
// FILTER TASKS
// =====================================

document.querySelectorAll(".filter-btn").forEach(button => {

    button.addEventListener("click", function() {

        setFilter(button.dataset.filter);

    });

});


// =====================================
// INITIALIZE APPLICATION
// =====================================

renderTasks();

fetchQuote();

console.log("TaskFlow application initialized successfully.");
