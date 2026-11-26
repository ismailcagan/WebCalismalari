const express = require("express")

const router = express.Router();

const path = require("path");

/*
router.use("/blogs/:blogid",function(req,res){
    res.sendFile(path.join(__dirname,"../views/users","blog-detail.html"))
});

router.use("/blogs",function(req,res){
    res.sendFile(path.join(__dirname,"../views/users","blogs.html"))
});

router.use("/",function(req,res){
    res.sendFile(path.join(__dirname,"../views/users","index.html"))
});
*/

router.use("/blogs/:blogid", function (req, res) {
    res.render("users/blog-detail")
});

router.use("/blogs", function (req, res) {
    res.render("users/blogs")
});

router.use("/", function (req, res) {
    res.render("users/index")
});
module.exports = router;

