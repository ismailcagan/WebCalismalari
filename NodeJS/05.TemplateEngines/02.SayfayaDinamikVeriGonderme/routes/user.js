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
const data = {
    title : "Popüler Kurslar",
    categories : ["Web Geliştirme","Programlama","Mobil Uygulamalar","Veri Analizi","Ofis Uygulamalari"],
    blogs:[
        {blogid:1,baslik:"Web Gelistirme",aciklama:"sıfırdan ileri seviyeye Web Gelistirme",resim:"1.jpg",anasayfa:true,onay:true},
        {blogid:2,baslik:"Mobil Gelistirme",aciklama:"sıfırdan ileri seviyeye Mobil Gelistirme",resim:"2.jpeg",anasayfa:true,onay:false},
        {blogid:3,baslik:"Veri Analizi Gelistirme",aciklama:"sıfırdan ileri seviyeye VeriAnalizi Gelistirme",resim:"3.jpg",anasayfa:false,onay:true},
    ]
}

router.use("/blogs/:blogid", function (req, res) {
    res.render("users/blog-detail")
});

router.use("/blogs", function (req, res) {
    res.render("users/blogs",data)
});

router.use("/", function (req, res) {
    res.render("users/index",data) // index.ejs -> dosyasına veri gönderdik ve h1 etiketinin içeriğini değiştirdik
});
module.exports = router;

