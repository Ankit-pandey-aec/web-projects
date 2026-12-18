let todoList = JSON.parse(localStorage.getItem("todo")) || [];

displayTodo();
function addTodo() {
  let itemElement = document.querySelector("#todo-item");
  let dateElement = document.querySelector("#todo-date");
  let itemValue = itemElement.value;
  let dateValue = formatDateDisplay(dateElement.value);
  if (!(itemValue || dateValue)) {
    return;
  }
  todoList.push({ item: itemValue, dueDate: dateValue });
  localStorage.setItem("todo", JSON.stringify(todoList));
  itemElement.value = "";
  dateElement.value = "";
  displayTodo();
}

function displayTodo() {
  let displayElement = document.querySelector(".display-container");
  let newHtml = "";
  for (let i = 0; i < todoList.length; i++) {
    let { item, dueDate } = todoList[i];
    newHtml += `
    <span> ${item} </span>
    <span> ${dueDate} </span>
    <button id="delete-btn" class="button" onclick = "todoList.splice(${i}, 1);
      localStorage.setItem('todo', JSON.stringify(todoList));
      displayTodo();">Delete</button>`;
  }
  displayElement.innerHTML = newHtml;
}

function formatDateDisplay(dateString) {
  if (!dateString) return;
  let [year, month, date] = dateString.split("-");
  return `${date}/${month}/${year}`;
}
