import React, { useContext } from "react";
import AppContext from "../context/AppContext";

const Profile = () => {
  const { user, userRecipe } = useContext(AppContext);

  return (
    <>
      <div className="container text-center my-4">
        <h1>Welcome, {user.name}</h1>
        <h2>{user.email}</h2>
      </div>

      <div className="container">
        <div className="text-center mx-auto mt-4" style={{ width: "1250px" }}>
          <div className="row d-flex justify-content-center align-content-center">
            {userRecipe?.map((data) => (
              <div key={data._id} className="col-md-3 my-3">
                  <img
                    src={data.imgUrl}
                    className="card-img-top"
                    alt="..."
                    style={{
                      width: "240px",
                      height: "240px",
                      border: "2px solid yellow",
                      borderRadius: "10px",
                    }}
                  />
                <div className="card-body">
                  <h5 className="card-title">{data.title}</h5>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </>
  );
};

export default Profile;
