const form = document.getElementById("todo");

if(!localStorage.getItem('todoList')) {
  populateStorage();
} else {
  setList();
}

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
    _toDoHTML += Object.keys(element)[0] + "</input></div>";
  });
  
  // append the updated todo list
  document.getElementById("to-do-list").innerHTML = _toDoHTML;
}

function clearLocalStorage() {
  localStorage.clear();
}

function addItemToLocalStorage(item) {
  const currentList = localStorage.getItem("todoList");
  let todoArray = [];
  if (currentList) {
    todoArray = JSON.parse(currentList);
  }
  else {
    localStorage.setItem('todoList', JSON.stringify([]));
  }
  todoArray.push(
    {[item]: "unchecked"}
  );
  localStorage.setItem("todoList", JSON.stringify(todoArray));
}


form.addEventListener('submit', (event) => {
    var todoList = document.getElementById('to-do-list');
    var todo_input = document.getElementById('to_do_input');
    var item = todo_input.value;

    todoList.innerHTML += "<div><input type='checkbox'>" + item + "</label></div>";
    
    // add to local storage
    addItemToLocalStorage(item);

    // prevent form submission from triggering
    event.preventDefault();
});
