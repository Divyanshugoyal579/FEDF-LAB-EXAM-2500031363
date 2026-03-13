//import { useState } from 'react'
//import reactLogo from './assets/react.svg'
//import viteLogo from './assets/vite.svg'
//import heroImg from './assets/hero.png'
//import './App.css'

import { BrowserRouter } from "react-router-dom"
import NavBar from "./exam/NavBar"

function App() {
  

  return (
    <div>
      <h1 style={{textAlign:"center"}}>LAB EXAM</h1> 
     <BrowserRouter>
      <NavBar/>
     </BrowserRouter>
     
    </div>


  )
}

export default App