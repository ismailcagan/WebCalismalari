
var kisi ={
    "isim":"ismail",
    "Soyadi":"ÇAĞAN",
    "Yaşı" :30,
    "Meslegi":"Yazılım Mühendisi"
}

alert("isim :"+kisi.isim)
alert("soyisim :"+kisi.Soyadi)
alert("Yaşı :"+kisi.Yaşı)
alert("Mesleği :"+kisi.Meslegi)

kisi.isim = "Ares"
alert("İsim :"+kisi.isim)
/*+++++++++++++++++++++++++++++++++++++++++++++++++++++++ */
var hobiler = {
    "spor":{"savunma":"Kickbox","Top":"Futbol"},
    "Kitap":["A_kitabı","B_Kitabı"],
    "selamVer": function Selam(){
        alert("Selam Ver...")
    }
}
alert("spor :"+hobiler.spor.savunma)
alert("Kitaplar :"+hobiler.Kitap[1])
hobiler.selamVer()