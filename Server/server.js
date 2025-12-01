const express = require("express");
const mongoose = require("mongoose");
const cors = require('cors')

const app = express();

app.use(express.json())
app.use(cors({
  origin: true,
  methods: ["GET", "POST", "PUT", "DELETE"],
  credentials: true
}))

const userRoutes = require('./routes/userRoutes')
const recipeRoutes = require('./routes/recipeRoutes')

mongoose
  .connect(
    "mongodb+srv://adarshg2612_db_user:HzLEbsiEn4GFF7vY@cluster0.u31jqfn.mongodb.net/",
    {
      dbName: "Recipe_App",
    }
  )
  .then(() => console.log("MongoDB Connected Successfully"))
  .catch((err) => console.log(err.message));


app.use('/api', userRoutes)

app.use('/api', recipeRoutes)

const PORT = 3000;

app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});



// adarshg2612_db_user
// HzLEbsiEn4GFF7vY

// mongodb+srv://adarshg2612_db_user:HzLEbsiEn4GFF7vY@cluster0.u31jqfn.mongodb.net/
