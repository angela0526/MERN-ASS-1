let taskInput = document.getElementById("taskInput");
let taskList = document.getElementById("taskList");
let message = document.getElementById("message");

function addTask() {

    let taskText = taskInput.value.trim();

    if (taskText === "") {
        alert("Please enter a task");
        return;
    }

    let li = document.createElement("li");

    let taskName = document.createElement("span");
    taskName.innerText = taskText;

    let buttonDiv = document.createElement("div");

    let completeButton = document.createElement("button");
    completeButton.innerText = "Complete";
    completeButton.className = "complete-btn";

    completeButton.onclick = function () {
        taskName.classList.toggle("completed");
    };

    let deleteButton = document.createElement("button");
    deleteButton.innerText = "Delete";
    deleteButton.className = "delete-btn";

    deleteButton.onclick = function () {
        li.remove();
        if (taskList.children.length === 0) {
            message.style.display = "block";
        }
    };

    buttonDiv.appendChild(completeButton);
    buttonDiv.appendChild(deleteButton);

    li.appendChild(taskName);
    li.appendChild(buttonDiv);

    taskList.appendChild(li);
    message.style.display = "none";
    taskInput.value = "";
}

taskInput.addEventListener("keypress", function(event) {

    if (event.key === "Enter") {
        addTask();
    }

});