const taskList = document.getElementById("taskList");

loadTasks();

function addTask() {

    const taskInput = document.getElementById("taskInput");

    if(taskInput.value === ""){
        alert("Please enter a task");
        return;
    }

    const li = document.createElement("li");

    li.innerHTML = `
        ${taskInput.value}
        <button class="delete" onclick="deleteTask(this)">X</button>
    `;

    taskList.appendChild(li);

    saveTasks();

    taskInput.value = "";
}

function deleteTask(button){
    button.parentElement.remove();
    saveTasks();
}

function saveTasks(){
    localStorage.setItem("tasks", taskList.innerHTML);
}

function loadTasks(){
    taskList.innerHTML = localStorage.getItem("tasks") || "";
}