const express = require("express");
require("dotenv").config();
const multer = require("multer");
const fs = require("fs");
const { connectDB } = require("./database/connect");
const productRouter = require("./router/productRouter");

connectDB();

const app = express();
app.use(express.json());

const upload = multer({
    dest: "uploads/",
});


app.post("/uploads", upload.single("file"), (req, res) => {
    if (req.file.size > 2000000) {
        fs.unlink(req.file.path, (err) => {});
        return res.status(400).json({ message: "File size exceeds 2MB limit" });
    }

    const newPath = req.file.path + req.file.originalname;
    fs.renameSync(req.file.path, newPath);
    res
    .status(201)
    .json({ message: "File uploaded successfully", file: req.file });
});

app.use("/products", productRouter);



app.listen(process.env.PORT, () => {
    console.log(`Server is running on port ${process.env.PORT}`);
});