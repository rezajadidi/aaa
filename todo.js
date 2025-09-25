let todoInput = document.getElementById("todoInput");
let todoButton = document.getElementById("addTodo");
let todoList = document.getElementById("todoList");
let doneList = document.getElementById("doneList")
todoButton.addEventListener("click",addTodo);
function addTodo(){
    let task = todoInput.value.trim();
    if (task==""){
        alert("please enter a task")
    }else{
        let li = document.createElement("li");
        let removeBut = document.createElement("button")
        todoList.appendChild(li);
        todoList.appendChild(removeBut);
        li.textContent = task;
        removeBut.textContent = "done"
        removeBut.addEventListener("click",removeTask);
        function removeTask(){
            let delBut = document.createElement("button");
            todoList.removeChild(li);
            todoList.removeChild(removeBut);
            doneList.appendChild(li);
            doneList.appendChild(delBut);
            
            delBut.textContent = "delete";
            delBut.addEventListener("click",del);
            function del (){
                doneList.removeChild(li);
                doneList.removeChild(delBut);
            }

    }
    todoInput.focus();
    todoInput.value = ""
    
    
    };
    
    
};