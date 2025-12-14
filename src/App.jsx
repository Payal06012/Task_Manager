import React, { useState } from 'react'
import {Routes , Route, useNavigate} from 'react-router-dom'
import Home from './Pages/Home'
import "./App.css"
import AddTask from './Pages/AddTask'

const App = () => {

  const [localData , setLocalData] = useState([]);

const Navigate = useNavigate();

 const Add = ()=>{
  console.log("Naviagte");
Navigate('/Add')
 }


  return (
  <>
  <header>
    <h1>Task Mamager</h1>
    <button onClick = {Add} >Add task</button>
  </header>
  <Routes>
<Route path= "/" element= {<Home/>}></Route>
<Route path= "/Add" element= {<AddTask Data = {localData}  />}></Route>


  </Routes>
  </>
  )
}

export default App
