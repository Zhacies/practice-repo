const todoList = [ ]; //empty array
renderTodoList();

function renderTodoList(){
  let todoListHTML = '';

  for (i = 0; i<todoList.length; i++){
    const num = todoList[i];
    const HTML = `<p>${num}</p>`;
    todoListHTML += HTML;
  }
  console.log(todoListHTML);
  document.querySelector('.adds')
    .innerHTML = todoListHTML;
}


function addToDo(){
 const inputElement = document.querySelector('.js-name-input');
 const name = inputElement.value; // put the value in name
 todoList.push(name);  // put it in array using push() method
 console.log(todoList);
 inputElement.value = ''; //reset the text inside of input
 renderTodoList();

}

