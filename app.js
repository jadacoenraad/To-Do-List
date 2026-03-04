let tasks = [];

const form = document.querySelector("form");
const input = document.querySelector(".task-input");
const taskList = document.querySelector(".task-list");
const numbers = document.getElementById("numbers");
const progress = document.getElementById("progress");

form.addEventListener("submit", function (e) {
    e.preventDefault();
    addTask();
});

function addTask() {
    const taskText = input.value.trim();
    if (taskText === "") return;

    const task = {
        id: Date.now(),
        text: taskText,
        completed: false
    };

    tasks.push(task);
    createTaskElement(task);
    input.value = "";
    updateStats();
}

function createTaskElement(task) {
    const li = document.createElement("li");
    li.classList.add("taskItem");
    li.setAttribute("data-id", task.id);

    const taskDiv = document.createElement("div");
    taskDiv.classList.add("task");

    const checkbox = document.createElement("input");
    checkbox.type = "checkbox";

    const span = document.createElement("span");
    span.textContent = task.text;

    const deleteBtn = document.createElement("button");
    deleteBtn.innerHTML = '<i class="fa-solid fa-trash"></i>';
    deleteBtn.classList.add("delete-btn");

    checkbox.addEventListener("change", () => {
        task.completed = checkbox.checked;
        span.classList.toggle("completed");
        updateStats();
    });

    deleteBtn.addEventListener("click", () => {
        tasks = tasks.filter(t => t.id !== task.id);
        li.remove();
        updateStats();
    });

    taskDiv.appendChild(checkbox);
    taskDiv.appendChild(span);

    li.appendChild(taskDiv);
    li.appendChild(deleteBtn);

    taskList.appendChild(li);
}

function updateStats() {
    const total = tasks.length;
    const completed = tasks.filter(task => task.completed).length;

    numbers.textContent = `${completed}/${total}`;

    const progressPercent = total === 0 ? 0 : (completed / total) * 100;
    progress.style.width = progressPercent + "%";

    // Confetti when all tasks completed
    if (total > 0 && completed === total) {
        confetti({
            particleCount: 150,
            spread: 70,
            origin: { y: 0.6 }
        });
    }
}