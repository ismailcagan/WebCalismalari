const express = require("express");
const router = express.Router();

const path = require("path")

const db = require("../Data/db")

router.use("/blog/create", async function (req, res) {
    try {

        const [category, ] = await db.execute("select*from category");
        res.render("admin/blog-create",{
            title:"Add Blog",
            categories : category
        })
    }
    catch (err) {
        console.log(err)
    }
});

router.use("/blogs/:blogid", function (req, res) {
    res.render("admin/blog-edit")
});

router.use("/blogs", function (req, res) {
    res.render("admin/blog-list")
});
module.exports = router;