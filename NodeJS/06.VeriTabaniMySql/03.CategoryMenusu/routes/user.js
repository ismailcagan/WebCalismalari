const express = require("express")

const router = express.Router();

const path = require("path");


const db = require("../Data/db");
const { title } = require("process");
/*
const data = {
    title: "Popüler Kurslar",
    categories: ["Web Geliştirme", "Programlama", "Mobil Uygulamalar", "Veri Analizi", "Ofis Uygulamalari1"],
    blogs: [
        { blogid: 1, baslik: "Web Gelistirme", aciklama: "sıfırdan ileri seviyeye Web Gelistirme", resim: "1.jpg", anasayfa: true, onay: true },
        { blogid: 2, baslik: "Mobil Gelistirme", aciklama: "sıfırdan ileri seviyeye Mobil Gelistirme", resim: "2.jpeg", anasayfa: true, onay: false },
        { blogid: 3, baslik: "Veri Analizi Gelistirme", aciklama: "sıfırdan ileri seviyeye VeriAnalizi Gelistirme", resim: "3.jpg", anasayfa: false, onay: true },
    ]
}
    */

router.use("/blogs/:blogid", function (req, res) {
    res.render("users/blog-detail")
});

router.use("/blogs", function (req, res) {
    db.execute("select*from blog where onay = 1")
        .then(result => {
            db.execute("select * from category")
                .then(sonuc => {
                    res.render("users/index", {
                        title: "Popüler Kurslar",
                        blogs: result[0],
                        categories: sonuc[0]
                    })
                }).catch(err => console.log(err))
        })
        .catch(err => console.log(err))
});

router.use("/", function (req, res) {
    // veri gönderme
    db.execute("select * from blog where anasayfa = 1 and onay = 1")
        .then(result => {
            db.execute("select * from category")
                .then(sonuc => {
                    res.render("users/index", {
                        title: "Popüler Kurslar",
                        blogs: result[0],
                        categories: sonuc[0]
                    })
                }).catch(err => console.log(err))
        })
        .catch(err => console.log(err))
});

module.exports = router;

