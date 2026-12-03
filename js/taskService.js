
// =====================================
// TASK SERVICE
// Handles all task operations
// =====================================

let tasks = [];


// ADD TASK

function addTask(title) {

    const newTask = {
        id: Date.now() + Math.random(),
        title: title,
        completed: false
    };

    tasks.push(newTask);
}


// DELETE TASK

function deleteTask(id) {

    tasks = tasks.filter(task => task.id !== id);

}


// COMPLETE / UNDO TASK

function toggleTask(id) {

    tasks = tasks.map(task => {

        if (task.id === id) {
            return {
                ...task,
                completed: !task.completed
            };
        }

        return task;

    });

}


// EDIT TASK

function editTask(id, newTitle) {

    tasks = tasks.map(task => {

        if (task.id === id) {
            return {
                ...task,
                title: newTitle
            };
        }

        return task;

    });

}


// GET ALL TASKS

function getTasks() {
    return tasks;
}


// CALCULATE STATISTICS

function getStatistics() {

    const total = tasks.length;

    const completed = tasks.filter(
        task => task.completed
    ).length;

    const pending = total - completed;

    return {
        total,
        completed,
        pending
    };

}


// EXPORT FUNCTIONS

export {
    addTask,
    deleteTask,
    toggleTask,
    editTask,
    getTasks,
    getStatistics
};
