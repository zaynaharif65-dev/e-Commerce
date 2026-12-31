
const express = require("express") 
const router = express.Router() 
const {addUser, getUser, getUserByid, updateUser, findByIdAndUpdate, deleteUser,loginUser, signup ,updateUserInfo} = require ("../controllers/userController")
router.post("/add",addUser) 
router.post("/login",loginUser) 
router.post("/signup",signup) 
router.get("/fetch", getUser) 
router.get("/fetch/:id", getUserByid) 
router.put("/update/:id",updateUser) 
router.put("/updateInfo", updateUserInfo);
module.exports = router
