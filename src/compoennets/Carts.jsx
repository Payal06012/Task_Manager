import React, { useState , useEffect} from 'react'

const Carts = ({Task}) => {

  // const [task , setTask] = useState([]);

  
    //   useEffect(() => {
    //   setTask(Task); 
    // }, [task]); 

  console.log(Task);
  return (
    <div>

    <p>Carts</p>
<div>
     {Task.map((task)=>{
      return(
      <div className={`card ${task.priority.toLowerCase()}`}>
      <h3>{task.title}</h3>
      <p>{task.description}</p>

      <div className="meta">
        <span>Priority: {task.priority}</span>
        <span>Due: {task.dueDate}</span>
      </div>
    </div>
      )

   })}
</div>
    </div>
  )
}

export default Carts
