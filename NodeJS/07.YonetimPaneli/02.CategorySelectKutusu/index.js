const express = require("express");
const app = express();

const path = require("path");


app.set("view engine","ejs")
app.get("view engine")

// // Veri tabanı bağlantısı
// const mysql = require("mysql2")
// const config = require("./config")
// let connection = mysql.createConnection(config.db)
// /*
// let connection = mysql.createConnection({
//     host:"localhost",
//     user:"root",
//     password:"12345",
//     database:"blogapp"
// })
//     */
// connection.connect(function(err){
//     if(err){
//         console.log(err);
//     }
//     else{
//             console.log("mysql server bağlantisi yapıldı")
//     }
//     /*
//     connection.query("select * from blog",function(err,result){
//         console.log(result)
//     })
//         */

// })
//+++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++

const userRoutes = require("./routes/user")
const adminRoutes = require("./routes/admin")

app.use("libs",express.static("node_moduls"));
app.use("/static",express.static(path.join(__dirname,"public")))

app.use("/admin",adminRoutes);
app.use(userRoutes);

app.listen(3000,function(){
    console.log("Listening on port 3000")
})