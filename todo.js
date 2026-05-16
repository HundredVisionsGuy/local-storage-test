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
  /* TODO
   * Loop through todoList and populate the fieldset 
   */
  window.alert("setList engaged");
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
