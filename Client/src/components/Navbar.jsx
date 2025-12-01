import React, { useContext } from 'react'
import { Link } from 'react-router-dom'
import AppContext from "../context/AppContext";


const Navbar = () => {
  const { isAuthenticated, setIsAuthenticated, logout } = useContext(AppContext)

  return (
    <>
    <div className="nav bg-dark p-2">
        <Link to={"/"} className="left text-light" style={{textDecoration: "none"}}>
            <h2>Recipe App</h2>
        </Link>
        <div className="right">
          {isAuthenticated && (
            <>
              <Link to={'/add'} className="btn btn-success mx-2">Add</Link>
              <Link to={'/profile'} className="btn btn-warning mx-2">Profile</Link>
              <div className="btn btn-danger mx-2" onClick={logout}>Logout</div>
            </>
          )}
          {!isAuthenticated && (
            <>
              <Link to={'/login'} className="btn btn-primary mx-2">Login</Link>
              <Link to={'/register'} className="btn btn-primary mx-2">Register</Link>
            </>
          )}
            <Link to={'/saved'} className="btn btn-secondary mx-2">Saved</Link>
        </div>
    </div>
    </>
  )
}

export default Navbar