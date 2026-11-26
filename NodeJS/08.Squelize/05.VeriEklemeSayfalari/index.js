const express = require("express");
const app = express();

const path = require("path");

app.set("view engine","ejs")
app.get("view engine")

app.use(express.urlencoded({extended:false}))

const userRoutes = require("./routes/user")
const adminRoutes = require("./routes/admin")

// Tabloları veri tabana eklemek için yazıldı
const Blog = require("./Models/blog")
const Category = require("./Models/category")


app.use("libs",express.static("node_moduls"));
app.use("/static",express.static(path.join(__dirname,"public")))

app.use("/admin",adminRoutes);
app.use(userRoutes);

app.listen(3000,function(){
    console.log("Listening on port 3000")
})