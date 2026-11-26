const { DataTypes, STRING } = require("sequelize");
const sequelize = require("../Data/db");
const { name } = require("ejs");

const Blog = sequelize.define("blog", {
    id: {
        type: DataTypes.INTEGER,
        autoIncrement: true,
        allowNull: false,
        primaryKey: true
    },
    baslik: {
        type: DataTypes.STRING,
        allowNull: false,
    },
    altbaslik: {
        type: DataTypes.STRING,
        allowNull: false,
    },
    aciklama: {
        type: DataTypes.TEXT,
        allowNull: true
    },
    resim: {
        type: DataTypes.STRING,
        allowNull: false,
    },
    anasayfa: {
        type: DataTypes.BOOLEAN,
        allowNull: false,
    },
    onay: {
        type: DataTypes.BOOLEAN,
        allowNull: false,
    },
    categoryId: {
        type: DataTypes.INTEGER,
        allowNull: false
    },
})
// Senkronizasyon Yapmak için
async function sync() {
    await Blog.sync({alter:true}) //force: true
    console.log("Blog tablosu eklendi")

    const count = await Blog.count()
    if (count == 0) {
        await Blog.create({
            baslik: "Komple Uygulamalı Web Gelistirme Eğitimi",
            altbaslik: "Alt Baslik 1",
            aciklama: "",
            resim: "1.jpg",
            anasayfa: true,
            onay: true,
            categoryId: 2
        }),
            await Blog.create({
                baslik: "Komple Uygulamalı Mobil Gelistirme Eğitimi",
                altbaslik: "Alt Baslik 2",
                aciklama: "",
                resim: "2.jpeg",
                anasayfa: true,
                onay: true,
                categoryId: 1
            }),
            await Blog.create({
                baslik: "Komple Uygulamalı Veri Analizi Eğitimi",
                altbaslik: "Alt Baslik 3",
                aciklama: "",
                resim: "3.jpg",
                anasayfa: true,
                onay: true,
                categoryId: 3
            }),
            await Blog.create({
                baslik: "Komple Uygulamalı Robotik Kodlama Eğitimi",
                altbaslik: "Alt Baslik 4",
                aciklama: "",
                resim: "1.jpg",
                anasayfa: true,
                onay: true,
                categoryId: 4
            }),
            await Blog.create({
                baslik: "Komple Uygulamalı Web Gelistirme Eğitimi",
                altbaslik: "Alt Baslik 5",
                aciklama: "",
                resim: "2.jpeg",
                anasayfa: true,
                onay: true,
                categoryId: 2
            })
    }
    console.log("Blog Eklendi")

}

sync()

module.exports = Blog