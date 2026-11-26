/*
Bu ders Routing (Yönlendirme) konusunu ele alıyor ve artık web sitenizi tek bir sabit sayfadan çıkarıp farklı URL adreslerine (sayfalara) göre farklı cevaplar veren dinamik bir yapıya dönüştürüyor.
*/


const express = require("express")

const app = express();

/*
app.use("/blogs/5", function (req, res) {
    console.log(req.params)
    res.send("blog detay sayfası")
});
app.use("/blogs/:blogid", function (req, res) {
    console.log(req.params)
    res.send("blog detay sayfası")
});
*/

/* app.use("/blogs/:blogid/users/:username", function (req, res) {
İki nokta üst üste (:) ile başlayan ifadeler dinamik URL parametrelerini temsil eder. Kullanıcı tarayıcıya /blogs/15/users/ahmet yazdığında bu rota yakalanır; 15 değeri blogid içine, ahmet değeri ise username içine otomatik olarak kaydedilir. 


Önceki Kodlarla Bağlantısı ve Kritik Sıralama Kuralı

• next() Yerine Yol Ayrımı: Bir önceki ders olan Middleware konusunda rotaya bakılmaksızın her istek next() ile bir alttaki bloğa aktarılıyordu. Burada ise gelen URL adresine göre doğru kapıdan içeri girilir ve res.send() ile cevap verilip döngü hemen bitirilir (bu yüzden next kullanılmamıştır).
• Yukarıdan Aşağıya Sıralama Mantığı (Çok Önemli): app.use() metodu, belirtilen yolla başlayan tüm adresleri yakalar. Bu nedenle kodda en özel adresten en genel adrese doğru bir sıralama yapılmıştır:
	1. Önce en uzun ve özel adres kontrol edilir: /blogs/:blogid/users/:username
	2. Eşleşmezse bir genel olan kontrol edilir: /blogs
	3. Hiçbiri eşleşmezse en genel kök adres olan / çalışır.
(Not: Eğer app.use("/", ...) bloğunu en üste yazsaydınız, bütün adresler / ile başladığı için diğer sayfaların hiçbiri çalışmaz, her yer anasayfaya düşerdi).


*/
app.use("/blogs/:blogid/users/:username", function (req, res) {
    console.log(req.params)
    res.send("blog detay sayfası")
});


app.use("/blogs", function (req, res) {
    res.send("blog sayfası")
});

app.use("/", function (req, res) {
    res.send("anasayfa")
});

app.listen(3000, function () {
    console.log("Listening on port 3000")
})

