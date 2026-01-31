let taskData = {};




const todo = document.querySelector("#todo");
const progress = document.querySelector("#progress");
const done = document.querySelector("#done");
const columns = [todo, progress, done];




let draggedTask = null;

function addTask(title, desc, col){
     const div = document.createElement("div");
     div.classList.add("task");
     div.setAttribute("draggable", "true");

     div.innerHTML = `
          <h2>${title}</h2>
          <p>${desc}</p>
          <button>Delete</button>
          `;
     col.appendChild(div);
     div.addEventListener("drag", (e)=>{
          draggedTask = div;
     })

     const deleteBtn = div.querySelector("button");
     deleteBtn.addEventListener("click", ()=>{
          div.remove();
          updateTaskCount();
     })

     return div;
}

function updateTaskCount(){
     columns.forEach((col)=>{
          const tasks = col.querySelectorAll(".task");
          const count = col.querySelector(".right");

          taskData[col.id] = Array.from(tasks).map(t =>{
               return {
                    title: t.querySelector("h2").innerText,
                    desc: t.querySelector("p").innerText
               }
          })
          localStorage.setItem("taskData", JSON.stringify(taskData));
          // we are converting in JSON.strigify because local storage only store string values

          count.textContent = tasks.length;
     })
}

if(localStorage.getItem("taskData")){
     const data = JSON.parse(localStorage.getItem("taskData"));
     taskData = data;


     // console.log(data);
     for(const col in data){
          // console.log(col, data[col]);
          const column = document.querySelector(`#${col}`);
          data[col].forEach((task)=>{
               addTask(task.title, task.desc, column);

          })

          // updateTaskCount();
          const tasks = column.querySelectorAll(".task");
          const count = column.querySelector(".right");
          count.textContent = tasks.length;
     }
}

const tasks = document.querySelectorAll(".task");


tasks.forEach((task)=>{
     task.addEventListener("drag", (e)=>{
          // console.log("Dragging ", e);
          draggedTask = task; 
     });
     // task.addEventListener("dragend", dragEnd);
});

function addDragEventOnCol(col){
     col.addEventListener("dragenter",(e)=>{
          e.preventDefault();
          col.classList.add("hover-over");
     })
     col.addEventListener("dragleave",(e)=>{
          e.preventDefault();
          col.classList.remove("hover-over");
     })
      col.addEventListener("dragover",(e)=>{
          e.preventDefault();
      })

      

      col.addEventListener("drop",(e)=>{
          e.preventDefault();
          // console.log("Dropped in ", e);
          // console.log("Dropped ", draggedTask, " in ", col);

          
          col.appendChild(draggedTask);
          col.classList.remove("hover-over");

          updateTaskCount();

          

          


          [todo, progress, done].forEach((col)=>{
               const tasks = col.querySelectorAll(".task");
               const count = col.querySelector(".right");
               count.textContent = tasks.length;
          })
      })

      

}

addDragEventOnCol(todo);
addDragEventOnCol(progress);
addDragEventOnCol(done);


// modal concept

const toggleModalBtn = document.querySelector("#toggle-modal");
const modal = document.querySelector(".modal");
const modalBg = document.querySelector(".modal .bg");
const addTaskBtn = document.querySelector("#add-new-task");


toggleModalBtn.addEventListener("click", ()=>{
     modal.classList.toggle("active");
});

modalBg.addEventListener("click", ()=>{
     modal.classList.remove("active");
});





addTaskBtn.addEventListener("click", ()=>{
     const taskTitle = document.querySelector("#task-title-input").value;
     const taskDesc = document.querySelector("#task-desc-input").value;

     addTask(taskTitle, taskDesc, todo);
     updateTaskCount();

     document.querySelector("#task-title-input").value = "";
     document.querySelector("#task-desc-input").value = "";

     modal.classList.remove("active");
          

});