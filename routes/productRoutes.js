const express = require("express");
const router = express.Router();
//we write 2 endpoints in object 
const {createProduct, getAllProducts } = require("../controllers/productController");

// post not get  
router.post("/products", createProduct);
 
router.get("/products/all", getAllProducts);

module.exports = router;
