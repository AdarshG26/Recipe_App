import React, { useContext, useState } from "react";
import AppContext from "../context/AppContext";
import { ToastContainer, toast, Bounce } from "react-toastify";
import { useNavigate } from "react-router-dom";

const Register = () => {
  const { register } = useContext(AppContext);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  const registerHandler = async (e) => {
    e.preventDefault();
    const result = await register(name, email, password);
    // console.log(result);

    toast(result.data.message, {
      position: "top-right",
      autoClose: 1000,
      hideProgressBar: false,
      closeOnClick: false,
      pauseOnHover: true,
      draggable: true,
      progress: undefined,
      theme: "light",
      transition: Bounce,
    });
    setTimeout(()=>{
        if(result.data.message === "User registered successfully"){
          navigate('/login')
        }
    }, 1500)
  };

  return (
    <>
    <ToastContainer />
      <div
        className="container my-5 p-5"
        style={{
          width: "600px",
          border: "2px solid yellow",
          borderRadius: "20px",
        }}
      >
        <h1 className="text-center">Register</h1>
        <form onSubmit={registerHandler} style={{ width: "400px", margin: "auto" }} className="mt-5 p-1">
          <div className="mb-3">
            <label htmlFor="exampleInputEmail1" className="form-label">
              Name:
            </label>
            <input
              type="text"
              className="form-control"
              id="exampleInputEmail1"
              aria-describedby="emailHelp"
              value={name}
              onChange={(e)=>setName(e.target.value)}
              required
            />
          </div>
          <div className="mb-3">
            <label htmlFor="exampleInputEmail1" className="form-label">
              Email:
            </label>
            <input
              type="email"
              className="form-control"
              id="exampleInputEmail2"
              aria-describedby="emailHelp"
              value={email}
              onChange={(e)=>setEmail(e.target.value)}
              required
            />
          </div>
          <div className="mb-3">
            <label htmlFor="exampleInputPassword1" className="form-label">
              Password:
            </label>
            <input
              type="password"
              className="form-control"
              id="exampleInputPassword1"
              value={password}
              onChange={(e)=>setPassword(e.target.value)}
              required
            />
          </div>
          <div className="container d-flex justify-content-center">
            <button type="submit" className="btn btn-primary w-50 mt-4 p-2">
              SignUp
            </button>
          </div>
        </form>
      </div>
    </>
  );
};

export default Register;
