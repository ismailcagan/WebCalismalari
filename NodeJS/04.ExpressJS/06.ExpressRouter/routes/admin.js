const express = require("express")
const router = express.Router(); // router eklendi

const path = require("path")

// app ifadesi router ile değiştirildi
router.use("/blog/create", function (req, res) {
    res.sendFile(path.join(__dirname, "../views/admin", "blog-create.html"))
});

router.use("/blogs/:blogid", function (req, res) {
    res.sendFile(path.join(__dirname, "../views/admin", "blog-edit.html"))
});

router.use("/blogs", function (req, res) {
    res.sendFile(path.join(__dirname, "../views/admin", "blog-list.html"))
});

// Router Dışarıya Açtık
module.exports = router;