const express = require("express");
const productCon = require("../controllers/productCon");
const router = express.Router();
const productModel = require("../models/productModel");

router.post("/addProduct", productCon.addProduct)
module.exports = router;