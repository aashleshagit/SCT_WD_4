const inputBox = document.getElementById("input-box");
const dateBox = document.getElementById("date-box");
const timeBox = document.getElementById("time-box");
const listContainer = document.getElementById("list-container");

function addTask(){

    if(inputBox.value.trim() === ""){
        alert("Please write something");
        return;
    }

    let li = document.createElement("li");

    // Left side (checkbox + text)
    let taskLeft = document.createElement("div");
    taskLeft.className = "task-left";

    let checkbox = document.createElement("input");
    checkbox.type = "checkbox";

    let span = document.createElement("span");
    span.innerText = inputBox.value + " (" + dateBox.value + " " + timeBox.value + ")";

    taskLeft.appendChild(checkbox);
    taskLeft.appendChild(span);

    // Delete button
    let deleteBtn = document.createElement("button");
    deleteBtn.innerText = "Delete";
    deleteBtn.className = "delete-btn";

    li.appendChild(taskLeft);
    li.appendChild(deleteBtn);

    listContainer.appendChild(li);

    inputBox.value = "";
    dateBox.value = "";
    timeBox.value = "";

    saveData();
}

// Click events
listContainer.addEventListener("click", function(e){

    // Checkbox clicked
    if(e.target.type === "checkbox"){
        e.target.parentElement.parentElement.classList.toggle("checked");
        saveData();
    }

    // Delete clicked
    if(e.target.classList.contains("delete-btn")){
        e.target.parentElement.remove();
        saveData();
    }

});

// Save to local storage
function saveData(){
    localStorage.setItem("tasks", listContainer.innerHTML);
}

// Load tasks
function showTask(){
    listContainer.innerHTML = localStorage.getItem("tasks");
}

showTask();
