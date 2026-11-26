
const express = require("express");

const app = express();

/* 
    Middleware (Ara Katman), kullanıcının tarayıcıdan gönderdiği istek (req) sunucunuza ulaştığı an ile sunucunun kullanıcıya cevap (res) gönderdiği an arasında çalışan fonksiyonlardır. İsteği yakalayan, üzerinde işlem yapan ve bir sonraki adıma aktaran bir güvenlik kontrol noktası veya işlem istasyonu gibi düşünebilirsiniz.


Middleware Ne İçin ve Nerede Kullanılır?

• Kullanıcı Yetkilendirme (Giriş Kontrolü): Bir kullanıcı profil sayfasına girmek istediğinde araya girer. Kullanıcının giriş yapıp yapmadığını kontrol eder, giriş yapmadıysa giriş sayfasına yönlendirir.
• Gelen Veriyi Okuma ve İşleme: Kullanıcının form doldurarak gönderdiği verileri (örneğin JSON veya form verilerini) Express'in anlayacağı formata çevirir.
• Kayıt Tutma (Logging): Sunucuya hangi saatte, hangi IP adresinden ve hangi sayfaya istek geldiğini terminale veya bir dosyaya kaydeder.
• Hata Yakalama: Sunucuda beklenmeyen bir hata oluştuğunda sistemin çökmesini engeller ve kullanıcıya anlamlı bir hata mesajı gösterir.


Satır Satır Yeni Kod Analizi

• app.use(function(req,res,next){
İlk ara katman fonksiyonunu tanımlar. Önceki derste sadece (req, res) vardı; burada akışı bir sonraki bloğa aktarabilmek için üçüncü parametre olarak next eklenmiştir.
• console.log("middleware 1")
Kullanıcı tarayıcıdan siteye girdiği an, ilk istasyona uğradığını kanıtlamak için terminale bu mesajı yazdırır.
• //res.end("middleware 1")
Eğitmen bu satırı yorum satırı (//) yaparak devre dışı bırakmış. Eğer aktif kalsaydı, istek daha birinci adımda sonlanacak ve alttaki 2. ve 3. katmanlara hiç geçemeyecekti.
• next()
İsteğin bu aşamadaki işinin bittiğini bildirir ve süreci bir alt satırdaki middleware bloğuna devreder. Bu komut yazılmazsa tarayıcı sonsuza kadar yükleniyor ekranında takılı kalır.
• app.use(function(req,res,next){ console.log("Middleware 2"); next() });
Birinci katmandan next() ile gönderilen isteği yakalayan ikinci istasyondur. Terminale "Middleware 2" yazar ve yine next() diyerek isteği üçüncü ve son istasyona aktarır.
• app.use(function(req,res){
Zincirin son halkasıdır. İsteği burada bitirip kullanıcıya cevap döneceği için artık next parametresine ihtiyaç duyulmamıştır.
• console.log("middleware 3")
İsteğin son aşamaya ulaştığını terminale yazdırır.
• res.send("<h1>Home Page</h2>")
Önceki derste kullanılan res.end() yerine Express'in kendi metodu olan res.send() kullanılmıştır. Bu komut hem HTML etiketlerini (<h1>) tarayıcıya başlık olarak işler hem de isteği sonlandırıp cevabı gönderir. (Not: Kapanış etiketi </h2> yazılmış ama tarayıcılar bunu otomatik toparlar).


Önceki Kodlarla Bağlantısı ve Çalışma Akışı

• Zincirleme Akış (Pipeline): Önceki kodda istek geliyordu, app.use yakalıyordu ve res.end ile hemen bitiyordu. Şimdi ise http://localhost:3000 adresine tek bir istek attığınızda arka planda şu sıra çalışır:
	1. Middleware 1 çalışır → terminale yazar → next() ile paslar.
	2. Middleware 2 çalışır → terminale yazar → next() ile paslar.
	3. Middleware 3 çalışır → terminale yazar → res.send() ile ekrana büyük harflerle Home Page basar ve döngüyü kapatır.
• res.end() ile res.send() Farkı: İlk dersteki res.end() saf Node.js metodudur ve sadece düz metin gönderir. Express'in sunduğu res.send() ise gönderdiğiniz verinin HTML olduğunu otomatik anlar ve tarayıcıya buna göre başlık bilgisi (Content-Type) ekler.


*/
app.use(function(req,res,next){
    console.log("middleware 1")
    //res.end("middleware 1")
    next()
});

app.use(function(req,res,next){
    console.log("Middleware 2")
    next()
});

app.use(function(req,res){
    console.log("middleware 3")
    res.send("<h1>Home Page</h2>")
    //res.end("middleware 2")
});

app.listen(3000,function(){
    console.log("Listening on port 3000")
});