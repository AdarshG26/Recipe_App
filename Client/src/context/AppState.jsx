import React, { useEffect, useState } from 'react'
import AppContext from './AppContext'
import axios from 'axios'

const AppState = (props) => {

  const [token, setToken] = useState("")
  const [recipe, setRecipe] = useState([])
  const [savedRecipe, setSavedRecipe] = useState([])
  const [user, setUser] = useState([])
  const [userId, setUserId] = useState("")
  const [userRecipe, setUserRecipe] = useState([])
  const [isAuthenticated, setIsAuthenticated] = useState(false)
  const [reload, setReload] = useState(true)

  const url = "http://localhost:3000/api";

  useEffect(() => {
    const fetchRecipe = async()=> {
      const api = await axios.get(`${url}/`,
      {
      headers: {
        "Content-Type": "application/json"
      },
      withCredentials: true
    })
    setRecipe(api.data.recipes)
    //console.log(api.data.recipes);
    }
    fetchRecipe()
    getSavedRecipe()
    profile()
    recipeByUser(userId)
  }, [token, userId, reload])

  useEffect(() => {
    if(token){
      localStorage.setItem("token", token)
    }
    const tokenFromLocalStorage = localStorage.getItem("token", token)
    if(tokenFromLocalStorage){
      setToken(tokenFromLocalStorage)
      setIsAuthenticated(true)
    }
  }, [token, reload])
  
  
  // register
  const register = async(name, email, password)=> {
    const api = await axios.post(`${url}/register`, {
      name, email, password
    },{
      headers: {
        "Content-Type": "application/json"
      },
      withCredentials: true
    })
    return api
  }

  // login
  const login = async(email, password)=> {
    const api = await axios.post(`${url}/login`, {
      email, password
    },{
      headers: {
        "Content-Type": "application/json"
      },
      withCredentials: true
    })
    setToken(api.data.token)
    setIsAuthenticated(true)
    return api
  }

  // add recipe
  const addRecipe = async(title, inst, ing1, ing2, ing3, ing4, qty1, qty2, qty3, qty4, imgUrl)=>{
    const api = await axios.post(`${url}/addrecipe`, {
      title, inst, ing1, ing2, ing3, ing4, qty1, qty2, qty3, qty4, imgUrl
    },{
      headers: {
        "Content-Type": "application/json",
        Auth: token
      },
      withCredentials: true
    })
    setReload(!reload)
    return api
  }

  // recipe by id
  const getRecipeById = async (id)=> {
    const api = await axios.get(`${url}/${id}`,{
      headers: {
      "Content-Type": "application/json"
      },
      withCredentials: true
    })
    return api
  }

  // save recipe by id
  const saveRecipeById = async(id)=> {
    const api = await axios.post(`${url}/savedrecipe/${id}`,{},{
      headers: {
      "Content-Type": "application/json",
      Auth: token
      },
      withCredentials: true
    })
    setReload(!reload)
    return api
  }

  // get saved recipe
  const getSavedRecipe = async()=> {
    const api = await axios.get(`${url}/savedrecipe`,{
      headers: {
      "Content-Type": "application/json",
      },
      withCredentials: true
    })
    //console.log("get seved recipes",api.data.recipes);
    setSavedRecipe(api.data.recipes)
  }

  // profile
  const profile = async()=> {
    const api = await axios.get(`${url}/user`,{
      headers: {
      "Content-Type": "application/json",
      Auth: token
      },
      withCredentials: true
    })
    //console.log("User coming: ",api.data.user);
    setUser(api.data.user)
    setUserId(api.data.user._id)
  }

  // get recipe by user id
  const recipeByUser = async(id)=> {
    const api = await axios.get(`${url}/user/${id}`,{
      headers: {
      "Content-Type": "application/json",
      Auth: token
      },
      withCredentials: true
    })
    console.log("USer specific recipe:", api);
    setUserRecipe(api.data.recipes)
  }

  // logout
  const logout = ()=> {
    localStorage.removeItem("token", token)
    setToken("")
    setIsAuthenticated(false)
  }

  return (
    <AppContext.Provider value={{login, register, addRecipe, recipe, getRecipeById, saveRecipeById, savedRecipe, user, userRecipe, isAuthenticated, setIsAuthenticated, logout}}>
        {props.children} 
    </AppContext.Provider>
  )
}

export default AppState