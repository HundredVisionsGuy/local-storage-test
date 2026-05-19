const form = document.getElementById("todo");
let todoField = document.getElementById("to-do-list");

window.addEventListener('load', (event) => {
  if(!localStorage.getItem('todoList')) {
    populateStorage();
  } else {
    setList();
  }

  // Add event listeners to buttons
  const addBtn = document.querySelector("#add-item-btn");
  addBtn.addEventListener("click", addItem);

  const saveBtn = document.querySelector("#save-list-btn");
  saveBtn.addEventListener("click", saveList);

  const clearBtn = document.querySelector("#clear-list-btn");
  clearBtn.addEventListener("click", clearList);
});


function populateStorage() {
  localStorage.setItem('todoList', JSON.stringify([]));
}

function setList() {
  // Pull todo list from local storage
  var _toDoList = this.localStorage.getItem("todoList");

  // convert from string to Array
  var _toDos = JSON.parse(_toDoList);

  // Prep HTML
  var _toDoHTML = "";

  // build the fieldset
  // loop through all elements in the Array
  _toDos.forEach(element => {
    const key = Object.keys(element)[0];

    // add checked attribute if it's checked
    if (element[key] == "checked") {
      _toDoHTML += '<div><input type="checkbox" checked>';
    }
    else {
      _toDoHTML += '<div><input type="checkbox">';
    }

    // add key and closing tags
    _toDoHTML += key;
    _toDoHTML += "</input></div>";
  });
  
  // append the updated todo list
  todoField.innerHTML = _toDoHTML;
}

function clearLocalStorage() {
  localStorage.clear();
}

function saveList(event) {
  // reset the list and start over
  localStorage.clear("todoList");
  populateStorage();

  let todoArray = [];

  // Loop through all to-do-list items 
  let inputs = todoField.querySelectorAll("input");
  inputs.forEach(input => {
    let item = input.nextSibling.textContent;
    let status = input.checked ? "checked": "unchecked";
    todoArray.push({[item]: status});
  });
  
  localStorage.setItem("todoList", JSON.stringify(todoArray));
  
  event.preventDefault();
}

function addItem(event) {
    var todo_input = document.getElementById('to_do_input');
    var item = todo_input.value;
    todo_input.value = "";

    todoField.innerHTML += "<div><input type='checkbox'>" + item + "</label></div>";
    
    event.preventDefault();
}

function clearList(event) {
  // Clear local storage
  clearLocalStorage();

  // remove inputs from todo list
  todoField.innerHTML = "";
  
  event.preventDefault();
}
