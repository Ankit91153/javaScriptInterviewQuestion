const addTaskBtn = document.getElementById("addTaskBtn");
const taskInput = document.getElementById("taskInput");
const taskItems = document.getElementById("task-items");
console.log(taskItems);

const allTasksList = [];

const addTask = () => {
  const newTask = {
    id: Date.now(),
    title: taskInput.value,
  };
  allTasksList.push(newTask);
  taskInput.value = "";
  console.log(allTasksList);
  renderTasks();
};

const deleteTask = (taskId) => {
  const updatedTasksList = allTasksList.filter((task) => task.id !== taskId);

  allTasksList.length = 0;
  allTasksList.push(...updatedTasksList);
  renderTasks();
};
const renderTasks = () => {
  taskItems.innerHTML = "";
  allTasksList.forEach((task) => {
    const taskItemDiv = document.createElement("div");
    taskItemDiv.classList.add("task-item");

    const taskContentDiv = document.createElement("div");
    taskContentDiv.classList.add("task-content");

    const taskTitle = document.createElement("h3");
    taskTitle.innerText = task.title;
    taskTitle.id = task.id;
    taskTitle.style.cursor = "pointer";

    taskTitle.addEventListener("dblclick", (e) => {
      taskTitle.contentEditable = true;
      taskTitle.focus();
    });
    taskTitle.addEventListener("blur", (e) => {
      taskTitle.contentEditable = false;
      const updatedTasksList = allTasksList.map((task) => {
        if (task.id === Number(e.target.id)) {
          return {
            ...task,
            title: e.target.innerText,
          };
        }
        return task;
      });
      allTasksList.length = 0;
      allTasksList.push(...updatedTasksList);
      renderTasks();
    });
    taskTitle.addEventListener("keydown", (e) => {
      if (e.key === "Enter") {
        taskTitle.blur();
      }
    });

    const crossBtn = document.createElement("button");
    crossBtn.classList.add("cross-btn");
    crossBtn.innerText = "X";
    crossBtn.id = task.id;
    crossBtn.addEventListener("click", (e) => {
      deleteTask(Number(e.target.id));
    });

    taskContentDiv.appendChild(taskTitle);
    taskItemDiv.appendChild(taskContentDiv);
    taskItemDiv.appendChild(crossBtn);
    console.log(taskItemDiv);

    taskItems.appendChild(taskItemDiv);
  });
};
addTaskBtn.addEventListener("click", addTask);
taskInput.addEventListener("keypress", (e) => {
  if (e.key === "Enter") {
    addTask();
  }
});
