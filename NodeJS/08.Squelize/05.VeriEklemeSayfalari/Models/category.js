const { DataTypes, STRING } = require("sequelize");
const sequelize = require("../Data/db");

const Category = sequelize.define("category", {
    categoryid: {
        type: DataTypes.INTEGER,
        autoIncrement: true,
        allowNull: false,
        primaryKey: true
    },
    name: {
        type: DataTypes.STRING,
        allowNull: false,
    },

},
    {
        timestamps: false
    }
)

async function sync() {
    await Category.sync({alter:true}) //force: true
    console.log("Category tablosu eklendi")

    const count = await Category.count()

    if (count == 0) {
        // await Category.create({ name: "Mobil Gelistirme" });
        // await Category.create({ name: "Web Gelistirme" });
        // await Category.create({ name: "Veri Analizi" });

        await Category.bulkCreate([
            { name: "Web Gelistirme" },
            { name: "Mobil Geliştirme" },
            { name: "Veri Analizi" },
            { name: "Robotik Kodlama" }
        ])

        console.log("Kategory Eklendi");
    }

}

sync()

module.exports = Category