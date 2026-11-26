
const express = require("express");

const app = express();

/*
const path = require("path")
Node.js'in kendi içinde yerleşik olarak bulunan path (dosya yolu) modülünü projeye dahil eder
*/
const path = require("path")

app.use("/blogs/:blogid", function (req, res) {
    console.log(__dirname); //Çalışmakta olan bu index.js dosyasının bilgisayarınızda bulunduğu ana klasörün tam yolunu terminale yazdırır.
    console.log(__filename); // Klasör yoluna ek olarak dosyanın kendi adını da içeren tam yolu terminale yazdırır.

    //res.send("blog detay sayfası")

    // /home/ares/Desktop/Yazilimlar/WebCalismalari/NodeJS/02.ExpressJS/04.HtmlSayfasınınGetirilmesi/views/users/blogs.html

    /*
    • res.sendFile(path.join(__dirname,"views/users","blog-details.html"))
    Bu satır iki önemli işlemin birleşimidir:
    • path.join(...): Ana klasör yolunu (__dirname), içindeki alt klasörleri (views/users) ve dosya adını (blog-details.html) işletim sisteminize uygun şekilde birleştirerek tek bir eksiksiz dosya adresi üretir.
    • res.sendFile(...): Oluşturulan bu tam adresteki HTML dosyasını okur ve kullanıcının tarayıcısına web sayfası olarak gönderir.

    */
    res.sendFile(path.join(__dirname, "views/users", "blog-details.html"))
});

app.use("/blogs", function (req, res) {
    res.sendFile(path.join(__dirname, "views/users", "blogs.html"))
});

app.use("/", function (req, res) {
    res.sendFile(path.join(__dirname, "views/users", "index.html"))
});

app.listen(3000, function () {
    console.log("Listening on port 3000")
})

