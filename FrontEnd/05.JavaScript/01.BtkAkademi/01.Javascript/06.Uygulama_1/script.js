var kullanicilar = [
    { email: "asd@gmail.com", sifre: "123" },
    { email: "dsa@gmail.com", sifre: "321" }
]
var tivitler = [
    { email: "asd@gmail.com", tivit: "Bü gün hava çok güzel" },
    { email: "asd@gmail.com", tivit: "Bu gün ders çalıştım" },
    { email: "dsa@gmail.com", tivit: "Kendimi Kötü hissediyorum" }
]

var email = "dsa@gmail.com"
var sifre = "3210"

function Giris(){
    if(email == kullanicilar[0].email && sifre == kullanicilar[0].sifre){
        alert(tivitler[0].tivit+"\n"+tivitler[1].tivit)
    }
    else if(email == kullanicilar[1].email && sifre == kullanicilar[1].sifre){
        alert(tivitler[2].tivit)
    }
    else{
        alert("Kullanıcı Adi veya Şifre Yanlış")
    }
}
Giris()