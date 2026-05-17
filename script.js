let boardData = JSON.parse(localStorage.getItem("kanbanBoard")) || {
  todo: [],
  doing: [],
  done: []
};

function saveData(){
  localStorage.setItem("kanbanBoard", JSON.stringify(boardData));
}

function renderTasks(){

  document.getElementById("todo-tasks").innerHTML = "";
  document.getElementById("doing-tasks").innerHTML = "";
  document.getElementById("done-tasks").innerHTML = "";

  for(let column in boardData){

    boardData[column].forEach(task => {

      const taskDiv = document.createElement("div");

      taskDiv.className = "task";
      taskDiv.draggable = true;
      taskDiv.id = task.id;

      taskDiv.ondragstart = drag;

      taskDiv.innerHTML = `
        <span>${task.text}</span>

        <button class="delete-btn"
          onclick="deleteTask('${column}','${task.id}')">
          X
        </button>
      `;

      document.getElementById(column + "-tasks")
        .appendChild(taskDiv);

    });
  }
}

function addTask(column){

  const input = document.getElementById(column + "-input");

  const text = input.value.trim();

  if(text === "") return;

  const newTask = {
    id: Date.now().toString(),
    text: text
  };

  boardData[column].push(newTask);

  saveData();
  renderTasks();

  input.value = "";
}

function deleteTask(column,id){

  boardData[column] =
    boardData[column].filter(task => task.id !== id);

  saveData();
  renderTasks();
}

function drag(event){

  event.dataTransfer.setData("taskId", event.target.id);
}

function allowDrop(event){

  event.preventDefault();
}

function drop(event,targetColumn){

  event.preventDefault();

  const taskId = event.dataTransfer.getData("taskId");

  let draggedTask = null;
  let sourceColumn = null;

  for(let column in boardData){

    const foundTask =
      boardData[column].find(task => task.id === taskId);

    if(foundTask){

      draggedTask = foundTask;
      sourceColumn = column;
      break;
    }
  }

  if(draggedTask){

    boardData[sourceColumn] =
      boardData[sourceColumn]
      .filter(task => task.id !== taskId);

    boardData[targetColumn].push(draggedTask);

    saveData();
    renderTasks();
  }
}

renderTasks();