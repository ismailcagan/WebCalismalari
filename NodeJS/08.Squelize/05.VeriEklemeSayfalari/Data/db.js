
//const mysql = require("mysql2")
const config = require("../config")

const Sequelize = require("sequelize")
const sequelize = new Sequelize(
    config.db.database,
    config.db.user,
    config.db.password,
    {
        dialect: "mysql",
        host: config.db.host
    }
);

async function connect() {
    try {
        await sequelize.authenticate();
        console.log("mysql server bağlantısı yapıldı")
    }
    catch (err) {
        console.log(err)
    }
}

connect()

module.exports = sequelize;



// const mysql = require("mysql2")
// const config = require("../config")
// let connection = mysql.createConnection(config.db)

// connection.connect(function (err) {
//     if (err) {
//         console.log(err);
//     }
//     else {
//         console.log("mysql server bağlantisi yapıldı")
//     }
// })

// module.exports = connection.promise();
// // promise, async-aeait --> async