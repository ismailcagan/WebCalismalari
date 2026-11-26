const dizi = [1,2,3,4,5]

/* push fonksiyonu */
const kareDizisi =[]
dizi.forEach(sayi=>{
    kareDizisi.push(sayi * sayi)
})
/*alert(kareDizisi)*/

/* map fonksiyonu */

const mapDizi = dizi.map(sayi=>sayi * 3)
/*alert(mapDizi)*/

/* filter fonksiyonu */

const filtreDizi = dizi.filter(sayi=>sayi>2)
/*alert(filtreDizi)*/


/* reduce fonksiyonu */

const toplam = dizi.reduce((acc,sayi)=>{
    return acc + sayi
},10)
alert(toplam)







