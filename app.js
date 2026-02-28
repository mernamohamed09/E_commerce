require("dotenv").config();
const express = require("express");
const mongoose = require("mongoose");

const app = express();
app.use(express.json());
// we should write the port 
const PORT = process.env.PORT || 3000;
// async await
async function dbconnection() {
  
try {
  await mongoose.connect(process.env.DB_URL)
  console.log(process.env.DB_URL);
  
  console.log("DB Connected");
  
} catch (error) {
  console.log(err);
}

}
dbconnection();

const productRoutes = require("./routes/productRoutes");

app.use("/api", productRoutes);
// port + ``
app.listen(PORT, () => console.log(`Server Running on port ${PORT}`));
