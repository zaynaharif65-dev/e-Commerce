const express = require("express");
const multer = require("multer");
const path = require("path");

const {
  addProduct,
  getProduct,
  getProductByid,
  updateProduct,
  deleteProduct
} = require("../controllers/productController");

const router = express.Router();

const storage = multer.diskStorage({

  destination: "uploads/",

  filename: (req, file, cb) => {
    cb(null, Date.now() + path.extname(file.originalname));
  }

});

const upload = multer({ storage });

router.post("/add", upload.single("image"), addProduct);

router.post("/update/:id", upload.single("image"), updateProduct);

router.get("/fetch", getProduct);

router.get("/fetchByid/:id", getProductByid);
router.delete("/delete/:id", deleteProduct);

module.exports = router;