const express = require("express");
const router = express.Router();

const fs = require("fs")

const path = require("path")

const db = require("../Data/db");

const imageUpload = require("../helpers/image-upload")

const { title } = require("process");

// Oluşturulan Modeller Çağırıldı
const Blog = require("../Models/blog")
const Category = require("../Models/category")

router.get("/blog/delete/:blogid", async function (req, res) {
    const blogid = req.params.blogid;
    try {
        const [blogs,] = await db.execute("select * from blog where blogid=?", [blogid]);
        const blog = blogs[0]

        res.render("admin/blog-delete", {
            title: "delete blog",
            blog: blog
        });
    }
    catch (err) {
        console.log("err")
    }
})

router.post("/blog/delete/:blogid", async function (req, res) {
    const blogid = req.body.blogid;
    try {
        await db.execute("delete from blog where blogid=?", [blogid])
        res.redirect("/admin/blogs?action=delete") // action bilgisi alındı
    }
    catch (err) {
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


router.post("/blog/create", imageUpload.upload.single("resim"), async function (req, res) {
    const baslik = req.body.baslik;
    const altbaslik = req.body.altbaslik;
    const aciklama = req.body.aciklama;
    const resim = req.file.filename;
    //const resim = req.body.resim;
    const kategori = req.body.categoryid;
    const anasayfa = req.body.anasayfa == "on" ? 1 : 0;
    const onay = req.body.onay == "on" ? 1 : 0;
    try {
        await Blog.create({
            baslik:baslik,
            altbaslik:altbaslik,
            aciklama:aciklama,
            resim:resim,
            anasayfa:anasayfa,
            onay:onay,
            categoryid:kategori
        })
        // await db.execute("INSERT INTO blog(baslik,aciklama,resim,anasayfa,onay,categoryid) VALUES (?,?,?,?,?,?)", [baslik, aciklama, resim, anasayfa, onay, kategori])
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

router.post("/blogs/:blogid", imageUpload.upload.single("resim"), async function (req, res) {
    const blogid = req.body.blogid;
    const baslik = req.body.baslik;
    const aciklama = req.body.aciklama;
    let resim = req.body.resim;
    if (req.file) {
        resim = req.file.filename;

        fs.unlink("./public/image/"+req.body.resim,err =>{ // eski görselin silinmesi için yapıldı
            console.log(err)
        })

    }
    const anasayfa = req.body.anasayfa == "on" ? 1 : 0;
    const onay = req.body.onay == "on" ? 1 : 0;
    const kategory = req.body.categoryid;

    try {
        await db.execute("update blog set baslik=?, aciklama=?, resim=?, anasayfa=?, onay=?, categoryid=? where blogid=?", [baslik, aciklama, resim, anasayfa, onay, kategory, blogid])
        res.redirect("/admin/blogs?action=edit") // action bilgisi alındı
    }
    catch (err) {
        console.log(err)
    }
})

router.get("/blogs", async function (req, res) {
    try {
        const [blogs,] = await db.execute("select blogid,resim,baslik from blog")
        res.render("admin/blog-list", {
            title: "blok-list",
            blogs: blogs,
            action: req.query.action /* listelemeye action metodu gönderildi ve listeleme sayfasına if bloklarıyla çağrıldı*/
        })
    }
    catch (err) {
        console.log(err)
    }
});


router.get("/categories", async function (req, res) {
    try {
        const [categories,] = await db.execute("select * from category")
        res.render("admin/category-list", {
            title: "category-list",
            categories: categories,
            action: req.query.action
        })
    }
    catch (err) {
        console.log(err)
    }
});

router.get("/category/create", async function (req, res) {
    try {
        res.render("admin/category-create", {
            title: "Add category",
        })
    }
    catch (err) {
        console.log(err)
    }
});

router.post("/category/create", async function (req, res) {
    const baslik = req.body.name;

    try {
        await Category.create({name:baslik});
        res.redirect("/admin/categories?action=create")
    }
    catch (err) {
        console.log(err)
    }

});

router.get("/categories/:categoryid", async function (req, res) {
    let categoryid = req.params.categoryid;
    try {
        const [categories,] = await db.execute("select * from category where categoryid=?", [categoryid])
        const category = categories[0]

        if (category) {
            return res.render("admin/category-edit", {
                name: category.name,
                category: category
            });
        }
        res.redirect("/admin/categories")
    }
    catch (err) {
        console.log(err)
    }
});

router.post("/categories/:categoryid", async function (req, res) {
    const categoryid = req.body.categoryid;
    const name = req.body.name;

    try {
        await db.execute("update category set name=? where categoryid=?", [name, categoryid])
        res.redirect("/admin/categories?action=edit") // action bilgisi alındı
    }
    catch (err) {
        console.log(err)
    }
})


router.get("/category/delete/:categoryid", async function (req, res) {
    const categoryid = req.params.categoryid;
    try {
        const [categories,] = await db.execute("select * from category where categoryid=?", [categoryid]);
        const category = categories[0]

        res.render("admin/category-delete", {
            category: category
        });
    }
    catch (err) {
        console.log("err")
    }
})

router.post("/category/delete/:categoryid", async function (req, res) {
    const categoryid = req.body.categoryid;
    try {
        await db.execute("delete from category where categoryid=?", [categoryid])
        res.redirect("/admin/categories?action=delete") // action bilgisi alındı
    }
    catch (err) {
        console.log(err)
    }
})


module.exports = router;