const express = require("express");
const app = express();

const path = require("path");

/*
EJS (Embedded JavaScript - Gömülü JavaScript), Node.js projelerinde dinamik web sayfaları oluşturmak için kullanılan popüler bir şablon motorudur (template engine).
Düz HTML dosyalarının içine doğrudan JavaScript kodları yazmanıza imkan tanır. Sunucu (Node.js/Express) tarafında gelen verileri HTML şablonlarıyla birleştirir ve işlenen son HTML sayfasını kullanıcıya (tarayıcıya) gönderir.

EJS Ne İşe Yarar? / Temel Avantajları

• Dinamik İçerik Üretimi: Veritabanından veya API'den gelen verileri (örneğin kullanıcı isimleri, ürün listeleri) HTML içinde kolayca göstermenizi sağlar.
• JavaScript Kullanımı: Şablon içinde if/else koşulları ve for/while döngüleri gibi saf JavaScript yapılarını rahatça kullanabilirsiniz.
• Kod Tekrarını Önleme (Layout / Parçalar): Web sitelerindeki üstbilgi (header), altbilgi (footer) veya kenar çubuğu (sidebar) gibi ortak alanları ayrı dosyalarda tutup (include ile) her sayfada tekrar tekrar yazmaktan kurtarır.
• Kolay Entegrasyon: Express.js gibi Node.js çatılarında (framework) çok hızlı bir şekilde view engine olarak ayarlanıp kullanılabilir.

*/
/*
Bu kod, Express uygulamasına HTML şablonlarını işlemek için hangi motoru kullanacağını söyler.
• İşlevi: Uygulamanın view engine (görünüm motoru) ayarını ejs olarak tanımlar.
• Sağladığı Kolaylık: Bu ayarı yaptığınızda res.render('index.ejs') yerine dosya uzantısını yazmadan doğrudan res.render('index') yazabilirsiniz. Express, dosyaları varsayılan olarak projenin kök dizinindeki views klasöründe arar.
*/
app.set("view engine","ejs")

/*
Bu kod, uygulama içinde o an aktif olan görünüm motorunun adını kontrol etmenizi veya okumanızı sağlar.
• İşlevi: Daha önce app.set ile belirlediğiniz "view engine" ayarının değerini döndürür. Yukarıdaki örnekten sonra çalıştırılırsa çıktı olarak "ejs" metnini verir.
• Kullanım Amacı: Büyük projelerde veya farklı modüllerde o an hangi şablon motorunun aktif olduğunu doğrulamak için kullanılır.

*/
app.get("view engine")

/*
Önemli Fark: Burada bahsedilen app.get('ayar_adi') metodu (tek parametreli kullanım), URL yönlendirmesi yapan app.get('/anasayfa', (req, res) => ...) metodundan tamamen farklıdır. Tek parametre verildiğinde ayar okur, yol (route) ve fonksiyon verildiğinde HTTP GET isteğini karşılar.
*/

const userRoutes = require("./routes/user")
const adminRoutes = require("./routes/admin")

app.use("libs",express.static("node_moduls"));
app.use("/static",express.static(path.join(__dirname,"public")))

app.use("/admin",adminRoutes);
app.use(userRoutes);

app.listen(3000,function(){
    console.log("Listening on port 3000")
})