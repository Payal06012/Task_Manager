import React, { useEffect, useState } from "react";
import { Task } from "../Data/Task";
import Carts from '../compoennets/Carts'

const Home = () => {
  const [task, setTask] = useState([]);
  const[toDo , setToDo] = useState([]);
    const[inProgress , setInProgress] = useState([]);
    const[complete , setComplete] = useState([]);


  console.log(task);

  const SetData = ()=>{
 const TodoEle = task.filter(task => task.status == "To-Do")

 const InProgressEle = task.filter(task => task.status == "InProgress")
 const CompleteEle = task.filter(task => task.status == "Complete")

 setToDo(TodoEle);
  setInProgress(InProgressEle);
   setComplete(CompleteEle);
   
  }

      useEffect(() => {
    setTask(Task); 
     const savedTasks = JSON.parse(localStorage.getItem("tasks"));
     console.log("savedTasks" , savedTasks);
    if (savedTasks) {
    setTask(...task , savedTasks)
    }

  }, []); 


    useEffect(() => {
    SetData(); 
  }, [task]); 


  //   useEffect(() => {
  //   console.log("ToDo:", toDo);
  //   console.log("InProgress:", inProgress);
  //   console.log("Complete:", complete);
  // }, [toDo, inProgress, complete]);

  // console.log("ToDo:", toDo);
        

  return (
    <>
      <div className="board">
        <div className="To-do">
          <h2>To-Do</h2>
           <Carts  Task ={toDo} />

        </div>
              <div className="In-progress">
          <h2>In Progress</h2>
          <Carts Task ={inProgress}/>
        </div>

        <div className="complete">
          <h2>Complete</h2>
          <Carts  Task = {complete} />

        </div>

  
      </div>
    </>
  );
};


export default Home;
