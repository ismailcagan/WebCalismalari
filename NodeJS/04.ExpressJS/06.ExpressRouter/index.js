const express = require("express");
const app = express();

const path = require("path")

// Ayrılan Routingler Buraya Çağrıldı
const userRoutes = require("./routes/user")
const adminRoutes = require("./routes/admin")

app.use("libs",express.static("node_moduls"));
app.use("/static",express.static(path.join(__dirname,"public")));

// Ayrılan Routingler Buraya Çağrıldı
app.use("/admin",adminRoutes);
app.use(userRoutes);

app.listen(3000,function(){
    console.log("Listening on port 3000")
});