const productModel = require("../models/productModel");


const addProduct = async (req, res) => {
    const { name, category, price } = req.body;
    await productModel.create({ name, category, price });
    res.status(201).json({ message: "Product added successfully" });
}



module.exports = {
    addProduct
}