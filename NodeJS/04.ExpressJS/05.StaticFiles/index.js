
const express = require("express");

const app = express();

// Static Klasörleri açar
app.use("libs",express.static("node_moduls"));

const path = require("path")

// public static kalsörüne erişmek için yazıldı ve ad olarak /static adı verildi.
// Dosyaya ulaşmak için dosya yolunu değil /static yazarak ulaşacağız
app.use("/static",express.static(path.join(__dirname,"public")));

app.use("/blogs/:blogid",function(req,res){
    res.sendFile(path.join(__dirname,"views/users","blog-detail.html"))
});

app.use("/blogs",function(req,res){
    res.sendFile(path.join(__dirname,"views/users","blogs.html"))
});

app.use("/",function(req,res){
    res.sendFile(path.join(__dirname,"views/users","index.html"))
});

app.listen(3000,function(){
    console.log("Listening on port 3000")
});