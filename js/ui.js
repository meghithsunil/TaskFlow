
// =====================================
// USER INTERFACE SERVICE
// =====================================

import {
    getTasks,
    getStatistics
} from "./taskService.js";


let currentFilter = "all";


// DISPLAY TASKS

function renderTasks() {

    const taskList = document.getElementById("task-list");

    const tasks = getTasks();

    taskList.innerHTML = "";


    // FILTER TASKS

    const filteredTasks = tasks.filter(task => {

        if (currentFilter === "completed") {
            return task.completed;
        }

        if (currentFilter === "pending") {
            return !task.completed;
        }

        return true;

    });


    // EMPTY MESSAGE

    if (filteredTasks.length === 0) {

        const message = document.createElement("p");

        message.id = "empty-message";

        message.textContent = tasks.length === 0
            ? "No tasks yet. Add your first task!"
            : "No tasks found in this filter.";

        taskList.appendChild(message);

    }


    // CREATE TASK ELEMENTS

    filteredTasks.forEach(task => {

        const taskItem = document.createElement("div");

        taskItem.className = task.completed
            ? "task-item completed"
            : "task-item";


        // TASK TITLE

        const title = document.createElement("span");

        title.className = "task-title";

        title.textContent = task.title;


        // ACTION BUTTONS

        const actions = document.createElement("div");

        actions.className = "task-actions";


        const completeBtn = document.createElement("button");

        completeBtn.textContent = task.completed
            ? "Undo"
            : "Complete";

        completeBtn.dataset.action = "toggle";

        completeBtn.dataset.id = task.id;


        const editBtn = document.createElement("button");

        editBtn.textContent = "Edit";

        editBtn.dataset.action = "edit";

        editBtn.dataset.id = task.id;


        const deleteBtn = document.createElement("button");

        deleteBtn.textContent = "Delete";

        deleteBtn.dataset.action = "delete";

        deleteBtn.dataset.id = task.id;


        actions.append(
            completeBtn,
            editBtn,
            deleteBtn
        );

        taskItem.append(title, actions);

        taskList.appendChild(taskItem);

    });


    renderStatistics();

}


// DISPLAY STATISTICS

function renderStatistics() {

    const stats = getStatistics();


    document.getElementById("total-count").textContent =
        stats.total;

    document.getElementById("completed-count").textContent =
        stats.completed;

    document.getElementById("pending-count").textContent =
        stats.pending;


    // OVERVIEW COUNTS

    document.getElementById("overview-completed").textContent =
        stats.completed;

    document.getElementById("overview-pending").textContent =
        stats.pending;


    // COMPLETION PERCENTAGE

    const completionRate = stats.total === 0
        ? 0
        : Math.round((stats.completed / stats.total) * 100);


    document.getElementById("completion-rate").textContent =
        `${completionRate}%`;


    // UPDATE PROGRESS BAR

    document.getElementById("progress-bar").style.width =
        `${completionRate}%`;

    document.getElementById("progress-track").setAttribute(
        "aria-valuenow",
        completionRate
    );

}


// FILTER TASKS

function setFilter(filter) {

    currentFilter = filter;


    document.querySelectorAll(".filter-btn").forEach(button => {

        button.classList.toggle(
            "active",
            button.dataset.filter === filter
        );

    });


    renderTasks();

}


// EXPORT FUNCTIONS

export {
    renderTasks,
    setFilter
};
