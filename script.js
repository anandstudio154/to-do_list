const input = document.getElementById("taskInput");
const addBtn = document.getElementById("addBtn");
const taskList = document.getElementById("taskList");
function add() {
    if (input.value.trim() == "") {
        return;
    }
    const del = document.createElement("button");
    del.textContent = "Delete";
    const li = document.createElement("li");
    li.textContent = input.value;
    li.appendChild(del);
    taskList.appendChild(li);
    input.value = "";
    del.addEventListener("click", function () {
        event.stopPropagation();
        li.remove();
    })
    li.addEventListener("click", function () {
        li.classList.toggle("completed");
    })
}
addBtn.addEventListener("click", add);
input.addEventListener("keydown", function (event) {
    if (event.key == "Enter") {
        add();
    }
});