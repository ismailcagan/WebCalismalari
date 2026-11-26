const express = require("express");
const router = express.Router();

const path = require("path")

const db = require("../Data/db");
const { title } = require("process");

// ceraet işlemi olacağı için use ifadesini get ve post diye ayırdık
router.get("/blog/create", async function (req, res) {
    try {

        const [category,] = await db.execute("select*from category");
        res.render("admin/blog-create", {
            title: "Add Blog",
            categories: category
        })
    }
    catch (err) {
        console.log(err)
    }
});

router.post("/blog/create", async function (req, res) {
    const baslik = req.body.baslik;
    const aciklama = req.body.aciklama;
    const resim = req.body.resim;
    const kategori = req.body.categoryid;
    const anasayfa = req.body.anasayfa == "on" ? 1 : 0;
    const onay = req.body.onay == "on" ? 1 : 0;
    try {
        await db.execute("INSERT INTO blog(baslik,aciklama,resim,anasayfa,onay,categoryid) VALUES (?,?,?,?,?,?)", [baslik, aciklama, resim, anasayfa, onay, kategori])
        res.redirect("/")
    }
    catch (err) {
        console.log(err)
    }

});

router.use("/blogs/:blogid", function (req, res) {
    res.render("admin/blog-edit")
});
/* listelenecek bilgi getirildi ve view sayfası hazırandı */
router.get("/blogs", async function (req, res) {
    try{
        const [blogs, ] = await db.execute("select blogid,resim,baslik from blog")
        res.render("admin/blog-list",{
            title:"blok-list",
            blogs:blogs
        })
    }
    catch(err){
        console.log(err)
    }
});
module.exports = router;