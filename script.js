let todoList = [
  {
    id: 1,
    name: "Đánh người",
    status: false,
  },
  {
    id: 2,
    name: "Đánh chó",
    status: true,
  },
];
let renderTasks = (todoList) => {
  let html;
  if (todoList.length > 0) {
    html = todoList.map((task) => {
      return `<div class="task-item" data-id=${task.id}>
              <input type="checkbox" class="task-checkbox " ${task.status ? "checked" : ""}/>
              <span
                class="task-text ${task.status ? "completed" : ""}"
                >${task.name}</span
              >
              <div class="task-actions">
                <button class="btn-edit">✏️ Sửa</button
                ><button class="btn-delete">🗑️ Xóa</button>
              </div>
            </div>`;
    });
    return html.join("");
  } else {
    html = `<div class="empty-state">
          <div class="empty-state-icon">📋</div>
          <div class="empty-state-text">
            Chưa có công việc nào. Hãy thêm công việc mới!
          </div>
        </div>`;
    return html;
  }
};
let taskList = document.getElementById("taskList");
taskList.innerHTML = renderTasks(todoList);
// 2
let getNextId = (todoList) => {
  let max = todoList[0].id;
  todoList.forEach((task) => {
    if (task.id > max) {
      max = task.id;
    }
  });
  return max + 1;
};
let addNewTask = (todoList) => {
  let newTaskName = document.getElementById(`taskInput`).value;
  if (newTaskName.trim() !== "") {
    let newTask = {
      id: getNextId(todoList),
      name: newTaskName,
      status: false,
    };
    todoList.unshift(newTask);
    taskList.innerHTML = renderTasks(todoList);
    document.getElementById(`taskInput`).value = "";
    document.getElementById(`taskInput`).focus();
  } else {
    alert(`Nhập gì đi cu`);
  }
};
let btnAdd = document.getElementById(`addBtn`);
btnAdd.addEventListener(`click`, (e) => {
  e.preventDefault();
  addNewTask(todoList);
});
// 3
taskList.addEventListener("change", (e) => {
  if (e.target.classList.contains(`task-checkbox`)) {
    const taskItem = e.target.closest(`.task-item`);
    const taskId = +taskItem.getAttribute(`data-id`);
    todoList.find((task) => task.id === taskId).status = e.target.checked;
    console.log(todoList);
    taskList.innerHTML = renderTasks(todoList);
  }
});

taskList.addEventListener("click", (e) => {
  e.preventDefault();
  if (e.target.classList.contains(`btn-edit`)) {
    const taskItem = e.target.closest(`.task-item`);
    const taskId = +taskItem.getAttribute(`data-id`);
    let task = todoList.find((task) => task.id === taskId);
    let newTaskName = prompt(`Nhập tên mới cho công việc ${task.name}`);
    if (newTaskName !== undefined && newTaskName.trim() !== "") {
      task.name = newTaskName;
      taskList.innerHTML = renderTasks(todoList);
    }
  }
  if (e.target.classList.contains(`btn-delete`)) {
    const taskItem = e.target.closest(`.task-item`);
    const taskId = +taskItem.getAttribute(`data-id`);
    let task = todoList.find((task) => task.id === taskId);
    if (window.confirm(`Bạn có muốn xoá công việc ${task.name}`)) {
      let taskIndex = todoList.findIndex((task) => task.id === taskId);
      todoList.splice(taskIndex, 1);
      taskList.innerHTML = renderTasks(todoList);
    }
  }
});
