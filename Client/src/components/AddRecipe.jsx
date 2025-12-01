import React, { useContext, useState } from "react";
import AppContext from "../context/AppContext";
import { ToastContainer, toast, Bounce } from "react-toastify";
import { useNavigate } from "react-router-dom";

const AddRecipe = () => {
  const { addRecipe } = useContext(AppContext);
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    title: "",
    inst: "",
    ing1: "",
    ing2: "",
    ing3: "",
    ing4: "",
    qty1: "",
    qty2: "",
    qty3: "",
    qty4: "",
    imgUrl: "",
  });

  const onChangeHandler = (e)=> {
    const {name, value} = e.target
    setFormData({...formData, [name]: value})
  }

  const onSubmitHandler = async(e)=> {
    e.preventDefault();

    const {title, inst, ing1, ing2, ing3, ing4, qty1, qty2, qty3, qty4, imgUrl} = formData
    const result = await addRecipe(title, inst, ing1, ing2, ing3, ing4, qty1, qty2, qty3, qty4, imgUrl)

    console.log("add recipe result: ",result);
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
        navigate('/')
    }, 1500)
  }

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
        <h1 className="text-center">Recipe</h1>
        <form onSubmit={onSubmitHandler} style={{ width: "400px", margin: "auto" }} className="mt-5 p-1">
          <div className="mb-3">
            <label htmlFor="exampleInputEmail1" className="form-label">
              Title:
            </label>
            <input
              type="text"
              className="form-control"
              id="exampleInputEmail1"
              aria-describedby="emailHelp"
              name="title"
              value={formData.title}
              onChange={onChangeHandler}
            />
          </div>
          <div className="mb-3">
            <label htmlFor="exampleInputEmail1" className="form-label">
              Instruction:
            </label>
            <input
              type="text"
              className="form-control"
              id="exampleInputEmail1"
              aria-describedby="emailHelp"
              name="inst"
              value={formData.inst}
              onChange={onChangeHandler}
            />
          </div>
          <div className="mb-3">
            <label htmlFor="exampleInputEmail1" className="form-label">
              Ingredient 1:
            </label>
            <input
              type="ing1"
              className="form-control"
              id="exampleInputEmail1"
              aria-describedby="emailHelp"
              name="ing1"
              value={formData.ing1}
              onChange={onChangeHandler}
            />
          </div>
          <div className="mb-3">
            <label htmlFor="exampleInputEmail1" className="form-label">
              Ingredient 2:
            </label>
            <input
              type="text"
              className="form-control"
              id="exampleInputEmail1"
              aria-describedby="emailHelp"
              name="ing2"
              value={formData.ing2}
              onChange={onChangeHandler}
            />
          </div>
          <div className="mb-3">
            <label htmlFor="exampleInputEmail1" className="form-label">
              Ingredient 3:
            </label>
            <input
              type="text"
              className="form-control"
              id="exampleInputEmail1"
              aria-describedby="emailHelp"
              name="ing3"
              value={formData.ing3}
              onChange={onChangeHandler}
            />
          </div>
          <div className="mb-3">
            <label htmlFor="exampleInputEmail1" className="form-label">
              Ingredient 4:
            </label>
            <input
              type="text"
              className="form-control"
              id="exampleInputEmail1"
              aria-describedby="emailHelp"
              name="ing4"
              value={formData.ing4}
              onChange={onChangeHandler}
            />
          </div>
          <div className="mb-3">
            <label htmlFor="exampleInputEmail1" className="form-label">
              Quantity 1:
            </label>
            <input
              type="text"
              className="form-control"
              id="exampleInputEmail1"
              aria-describedby="emailHelp"
              name="qty1"
              value={formData.qty1}
              onChange={onChangeHandler}
            />
          </div>
          <div className="mb-3">
            <label htmlFor="exampleInputEmail1" className="form-label">
              Quantity 2:
            </label>
            <input
              type="text"
              className="form-control"
              id="exampleInputEmail1"
              aria-describedby="emailHelp"
              name="qty2"
              value={formData.qty2}
              onChange={onChangeHandler}
            />
          </div>
          <div className="mb-3">
            <label htmlFor="exampleInputEmail1" className="form-label">
              Quantity 3:
            </label>
            <input
              type="text"
              className="form-control"
              id="exampleInputEmail1"
              aria-describedby="emailHelp"
              name="qty3"
              value={formData.qty3}
              onChange={onChangeHandler}
            />
          </div>
          <div className="mb-3">
            <label htmlFor="exampleInputEmail1" className="form-label">
              Quantity 4:
            </label>
            <input
              type="text"
              className="form-control"
              id="exampleInputEmail1"
              aria-describedby="emailHelp"
              name="qty4"
              value={formData.qty4}
              onChange={onChangeHandler}
            />
          </div>
          <div className="mb-3">
            <label htmlFor="exampleInputEmail1" className="form-label">
              Image URL:{" "}
            </label>
            <input
              type="text"
              className="form-control"
              id="exampleInputEmail1"
              aria-describedby="emailHelp"
              name="imgUrl"
              value={formData.imgUrl}
              onChange={onChangeHandler}
            />
          </div>
          <div className="container d-flex justify-content-center">
            <button type="submit" className="btn btn-primary w-50 mt-4 p-2">
              Add
            </button>
          </div>
        </form>
      </div>
    </>
  );
};

export default AddRecipe;
