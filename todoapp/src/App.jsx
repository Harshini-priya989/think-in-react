import { useState } from "react";
import TodoItem from "./TodoItem";

function App(){
  const[tasks,setTasks]=useState([
    {text:"Buy Milk" ,completed:false},
    {text:"study react",completed:false},
    {text:"sleep",completed:false},
  ]);
  const[newTask,setNewTask]=useState("");
  const[filter,setFilter]=useState("all");
 function handleaddtask(){
  if(newTask===""){
    return ;
  }
  setTasks(function(prevTasks){
    return [...prevTasks,{text:newTask,completed:false}];
  })
  setNewTask("");
 }
  function handleinputchange(e){
    setNewTask(e.target.value);
  }
  function handleDeleteTask(indextodel){
    setTasks(function(prevTasks){
      return prevTasks.filter(function(_,index){
        return index!==indextodel;
      });
      
    });
  }
  function handletoggle(indetotoggle){
    setTasks(function(prevTasks){
      return prevTasks.map(function(task,index){
        if(index===indetotoggle){
          return {
            ...task,completed:!task.completed
          };
        }
        return task;
      });
    });
  }
  const filteredTasks=tasks.filter(function(task){
    if(filter==="completed"){
      return task.completed===true;
    }
    if(filter==="pending"){
      return task.completed===false;
    }
    return true;
  });
  return (
    <div>
      <h1>
        Todo app
      </h1>
      <input type="text" placeholder="Enter Task" value={newTask} onChange={handleinputchange}/>
      <button onClick={handleaddtask}>Add</button>
      <div>
        <button onClick={()=>setFilter("all")}>All</button>
        <button onClick={()=>setFilter("completed")}>Completed</button>
        <button onClick={()=>setFilter("pending")}>Pending</button>
      </div>
      <ul>
        {
          filteredTasks.map(function(task,index){
            return (
              <TodoItem 
              key={index}
              task={task}
              index={index}
              onToggle={handletoggle}
              onDelete={handleDeleteTask}
              />

            );
          })
        }
      </ul>
    </div>

  );
}
export default App;