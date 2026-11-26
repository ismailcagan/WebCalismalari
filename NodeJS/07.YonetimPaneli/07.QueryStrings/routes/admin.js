const express = require("express");
const router = express.Router();

const path = require("path")

const db = require("../Data/db");
const { title } = require("process");


router.get("/blog/delete/:blogid",async function(req,res){
    const blogid = req.params.blogid;
    try{
        const [blogs, ] = await db.execute("select * from blog where blogid=?",[blogid]);
        const blog = blogs[0]

        res.render("admin/blog-delete",{
            title:"delete blog",
            blog:blog
        });
    }
    catch(err){
        console.log("err")
    }
})

router.post("/blog/delete/:blogid",async function(req,res){
    const blogid = req.body.blogid;
    try{
        await db.execute("delete from blog where blogid=?",[blogid])
        res.redirect("/admin/blogs?action=delete") // action bilgisi alındı
    }
    catch(err){
        console.log(err)
    }
})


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
        res.redirect("/admin/blogs?action=create") // action bilgisi alındı
    }
    catch (err) {
        console.log(err)
    }

});

router.get("/blogs/:blogid", async function (req, res) {
    let blogid = req.params.blogid;
    try {
        const [blogs,] = await db.execute("select * from blog where blogid=?", [blogid])
        const [categories,] = await db.execute("select * from category")
        const blog = blogs[0]

        if (blog) {
            return res.render("admin/blog-edit", {
                title: blog.baslik,
                blog: blog,
                categories: categories
            });
        }
        res.redirect("/admin/blogs")
    }
    catch (err) {
        console.log(err)
    }
});

router.post("/blogs/:blogid", async function (req, res) {
    const blogid = req.body.blogid;
    const baslik = req.body.baslik;
    const aciklama = req.body.aciklama;
    const resim = req.body.resim;
    const anasayfa = req.body.anasayfa == "on" ? 1 : 0;
    const onay = req.body.onay == "on" ? 1 : 0;
    const kategory = req.body.categoryid;

    try {
        await db.execute("update blog set baslik=?, aciklama=?, resim=?, anasayfa=?, onay=?, categoryid=? where blogid=?", [baslik, aciklama, resim, anasayfa, onay, kategory, blogid])
        res.redirect("/admin/blogs?action=edit") // action bilgisi alındı
    }
    catch(err) {
        console.log(err)
    }
})

router.get("/blogs", async function (req, res) {
    try {
        const [blogs,] = await db.execute("select blogid,resim,baslik from blog")
        res.render("admin/blog-list", {
            title: "blok-list",
            blogs: blogs,
            action:req.query.action /* listelemeye action metodu gönderildi ve listeleme sayfasına if bloklarıyla çağrıldı*/
        })
    }
    catch (err) {
        console.log(err)
    }
});
module.exports = router;