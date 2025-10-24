import React from 'react'
import { Link } from 'react-router-dom'
import "../Welcome/Welcome.css"
const Welcome = () => {
  return (
    <>
    <div className='main-box'>
      <div className='container my-box '>
      <div className='content'>
      <h1>🧠 JavaScript Quiz</h1>
    <p>click below to start</p>
    <Link to="/quiz" ><button className='start-btn' >Start Quiz</button></Link>
    </div>
    </div>
    </div>
    
    
    </>

    
  )
}

export default Welcome