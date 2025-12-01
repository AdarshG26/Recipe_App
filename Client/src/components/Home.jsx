import React, { useContext } from 'react'
import AppContext from '../context/AppContext'
import { useNavigate } from 'react-router-dom'
import { ToastContainer, toast, Bounce } from 'react-toastify';


const Home = () => {
  const {recipe, saveRecipeById} = useContext(AppContext)
  const navigate = useNavigate()

  const saved = async (id)=> {
    const result = await saveRecipeById(id)
    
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
  }

  return (
    <>
    <ToastContainer />
    <div className="text-center mx-auto mt-4" style={{width: "1250px"}}>
      <div className="row d-flex justify-content-center align-content-center">
      {recipe.map((data)=><div key={data._id} className='col-md-3 my-3'>
        <div className="card bg-dark text-light" style={{width: "18rem"}}>
          <div className='d-flex justify-content-center align-content-center p-3'>
            <img src={data.imgUrl} className="card-img-top" alt="..." style={{width: "240px", height: "240px", border: "2px solid yellow", borderRadius: "10px"}}/>
          </div>
          <div className="card-body">
            <h5 className="card-title">{data.title}</h5>
            <p className="card-text">{data.inst}</p>
            <div>
              <button className="btn btn-primary mx-2 w-25" onClick={()=>navigate(`/${data._id}`)}>View </button>
              <button className="btn btn-warning mx-2 w-25" onClick={()=>saved(data._id)}>Save</button>
            </div>
          </div>
        </div>
      </div>)}
      </div>
    </div>
    </>
  )
}

export default Home