const {DataTypes, STRING} = require("sequelize");
const sequelize = require("../Data/db");

const Category = sequelize.define("blog",{
    categoryid:{
        type:DataTypes.INTEGER,
        autoIncrement:true,
        allowNull:false,
        primaryKey:true
    },
    name:{
        type:DataTypes.STRING,
        allowNull:false,
    },
 
})
module.exports = Category