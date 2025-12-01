import React from 'react'
import {BrowserRouter as Router, Routes, Route } from 'react-router-dom'

import Navbar from './components/Navbar'
import Login from './components/Login'
import Register from './components/Register'
import AddRecipe from './components/AddRecipe'
import Profile from './components/Profile'
import Saved from './components/Saved'
import Home from './components/Home'
// import FetchRecipeById from './components/FetchRecipeById'
import Details from './components/Details'

const App = () => {
  return (
    <>
    <Router>
      <Navbar />

      <Routes>
        <Route path='/' element={<Home />}></Route>
        <Route path='/login' element={<Login />}></Route>
        <Route path='/register' element={<Register />}></Route>
        <Route path='/add' element={<AddRecipe />}></Route>
        <Route path='/profile' element={<Profile />}></Route>
        <Route path='/saved' element={<Saved />}></Route>
        <Route path='/:id' element={<Details />}></Route>
      </Routes>
    </Router>
    </>
  )
}

export default App