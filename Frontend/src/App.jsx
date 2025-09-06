import React from 'react'
import Register from './react/Register'
import './App.css'
import Login from './react/Login'
import { Route, Routes } from 'react-router-dom'
import Dashboard from './react/Dashboard'

const App = () => {
  return (
    <div>
      <Routes>
        <Route path='/' element={<Login/>}/>
        <Route path='/register' element={<Register/>}/>
        <Route path='/dashboard' element={<Dashboard/>}/>        
      
      </Routes>
    </div>
  )
}

export default App
