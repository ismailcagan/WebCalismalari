/* indirilen express.js kütüphanesini projeye dahil eder.
    artık express değişkeni üzerinden kütüphanenin
        bütün özelliklerini kullanabiliyoruz
*/
const express = require("express")

/* Dahil edilen Express fonksiyonunu çalıştırarak asıl sunucu
    uygulamamızı oluşturur ve app değişkenine atar.
   Bundan sonraki tüm yönlendirme, ayar ve başlatma 
     işlemlerini bu app nesnesi üzerinden yapılacak */
const app = express()

/* 
    Sunucuya gelen her türlü isteği(request) yakalayan bir ara katman (middleware) fonksiyonu başlatır.Tarayıcıdan hangi adrese girilirse girilsin bu blok çalışır

    req -> Kullanıcının tarayıcıdan gönderdiği isteği(Request) temsil eder. Kullanıcının hangi sayfaya girmek istediği veya gönderdiği veriler burada tutulur.

    res -> Sunucunun kullanıcıya geri göndereceği cevabı(Response) temsil eder.

    res.end("home page") -> Kullanıcın tarayıcısına "home page" cevabını gönderir ve bu isteğin sonlandığını sunucuya bildirir.Tarayıcı ekranında bu yazıyı görürsünüz

    app.use -> içine yazılan fonksiyonun bittiğini gösterir
*/

// herhangi gelen talebde hello word yazısı response olarak gelecek 
app.use(function(req,res){
    res.end("home page")
});

/*
    app.listen(3000,function(){) -> Oluşturulan sunucuyu bilgisayarda 3000 numaralı portundan dış dünyaya(veya kendi tarayıcımıza ) dinlemeye açar. Artık http://localhost:3000 adresine girildiğinde sunucunuz bu isteği duyup cevap verebilir.

    console.log("listening on port 3000") -> sunucu 3000 portunda başarıyla çalışmaya başladığı an kendi termina ekranınıza bu bilgi mesajı yazdırılır. Böylece sunucunun sorunsuz açıldığını anlarsınız.

    app.listen -> fonksiyonun kapanış parantezi
*/
app.listen(3000,function(){
    console.log("listening on port 3000");
});