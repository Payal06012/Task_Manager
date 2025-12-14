import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import './AddTask.css'

const AddTask = ({ Data }) => {
  const [form, setForm] = useState({
    title: "",
    description: "",
    priority: "Low",
    status: "To-Do",
    dueDate: ""
  });

    const Navigate = useNavigate();

    const closeModal=()=>{
      Navigate("/");
    }

  const submitHandler = () => {
    const old = JSON.parse(localStorage.getItem("tasks")) || [];

    old.push({
      ...form,
      id: Date.now(),
    
    });


    localStorage.setItem("tasks", JSON.stringify(old));
    closeModal();

  };

  return (
    <div className="Addtask">
      <div className="box">
        <h2>Add Task</h2>

        <input placeholder="Title" onChange={e => setForm({ ...form, title: e.target.value })} />
        <textarea placeholder="Description" onChange={e => setForm({ ...form, description: e.target.value })} />

        <select onChange={e => setForm({ ...form, priority: e.target.value })}>
          <option>Low</option>
          <option>Medium</option>
          <option>High</option>
        </select>

        <input type="date" onChange={e => setForm({ ...form, dueDate: e.target.value })} />

        <button onClick={submitHandler}>Save</button>
        <button onClick={closeModal} className="cancel">Cancel</button>
      </div>
    </div>
  );
};

export default AddTask;
