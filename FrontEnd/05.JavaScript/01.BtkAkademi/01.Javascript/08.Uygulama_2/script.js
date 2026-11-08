
var kullanicilar = [
    { email: "asd@gmail.com", sifre: "123" },
    { email: "dsa@gmail.com", sifre: "321" }
]
var tivitler = [
    { email: "asd@gmail.com", tivit: "Bü gün hava çok güzel" },
    { email: "asd@gmail.com", tivit: "Bu gün ders çalıştım" },
    { email: "dsa@gmail.com", tivit: "Kendimi Kötü hissediyorum" }
]

var Disemail = "asd@gmail.com"
var Dissifre = "123"

function KullaniciVarmi(email, sifre) {
    for (let i = 0; i < kullanicilar.length; i++) {
        if (kullanicilar[i].email == email && kullanicilar[i].sifre == sifre) {

            return {
                kulEmail : kullanicilar[i].email,
                kulSifre : kullanicilar[i].sifre
            };
        }
    }
    return false;
}

function Giris() {
    let giris_yapan_kullanici = KullaniciVarmi(Disemail,Dissifre)
    if(giris_yapan_kullanici){
        for(let i=0;i<tivitler.length;i++){
            if(tivitler[i].email == giris_yapan_kullanici.kulEmail){
                alert(tivitler[i].tivit)
            }
        }
    }
    else{
        alert("Böyle bir kullanıcı yok")
    }
}
Giris()