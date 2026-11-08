/*
dizi =[1,2,3,"bir","iki","üç"]
alert(dizi)
alert("Dizinin 3.elemanı :"+dizi[2])

for(let i=0;i<dizi.length;i++){
    alert(dizi[i])
}
*/
/*+++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++*/
/*
var fonksiyonDizisi =[function BirinciFonksiyon(){
    alert("1. fonksiyon çalıştı")
},function IkinciFOnksiyon(){
    alert("2. FOnksiyon Çalıştı")
}]
alert(fonksiyonDizisi[0]())
alert(fonksiyonDizisi[1]())
*/
/*+++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++ */

var harfler =["a","b","c","d","e","f"]

var dizinin_son_elemanını_cıkar_ver = harfler.pop()
//alert(dizinin_son_elemanını_cıkar_ver)

var  dizinin_ilk_elemanını_cikar_ver = harfler.shift()
//alert(dizinin_ilk_elemanını_cikar_ver)

var diziye_eleman_ekle_ve_sayiyi_ver = harfler.push("g")
//alert(diziye_eleman_ekle_ve_sayiyi_ver)
//alert(harfler)

var iki_diziyi_birlestirme = harfler.concat(["h","ı","i"])
//alert(iki_diziyi_birlestirme)

var diziyi_siralama = harfler.sort()
//alert(diziyi_siralama)

var dizinin_eleman_sayisini_verme = harfler.length
alert(dizinin_eleman_sayisini_verme)


