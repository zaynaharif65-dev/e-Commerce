const Product = require("../models/Product");

const addProduct = async (req, res) => {
    try {
        console.log("Body:", req.body);
        console.log("File:", req.file);

        const product = await Product.create({
    image: req.file
        ? `http://localhost:4000/uploads/${req.file.filename}`
        : null,
    title: req.body.title,
    description: req.body.description,
    price: req.body.price,
    category: req.body.category,
    subCategory: req.body.subCategory,
    discount: req.body.discount,
    quantity: req.body.quantity,
    brand: req.body.brand
});
        console.log("Product created:", product);

        res.status(201).json(product);

    } catch (error) {
        console.log("ERROR:", error);

        res.status(500).json({
            message: error.message
        });
    }
};


const getProduct = async (req, resp) => {

    let category = req.query.category;
    let subCategory = req.query.subCategory;

    console.log("CATEGORY:", category);
    console.log("SUBCATEGORY:", subCategory);

    if (category && subCategory) {

        let product = await Product.find({
            category: category,
            subCategory: subCategory
        });

        resp.json(product);

    } else if (category) {

        let product = await Product.find({
            category: category
        });

        resp.json(product);

    } else {

        let product = await Product.find();

        resp.json(product);
    }
};
 
const getProductByid = async(req,resp)=>{
    let product = await Product.findById(req.params.id)
    resp.json(product)
}
const updateProduct = async(req,resp)=>{
    let product = await Product.findByIdAndUpdate(req.params.id, req.body,{new:true})
    resp.send("product updated")
}
const deleteProduct = async(req,resp)=>{
    await Product.findByIdAndDelete(req.params.id)
    resp.send("Prodcut deleted")
}
module.exports = {addProduct,getProduct, getProductByid,updateProduct,deleteProduct};