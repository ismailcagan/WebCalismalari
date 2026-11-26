class Personel {

    constructor(ad, soyad) {
        this.ad = ad;
        this.soyad = soyad;
    }

    kaydet() {
        alert("Personel Kaydedildi\t"+this.ad+"\t"+this.soyad)
    }
}

personel = new Personel("ismail", "cagan")
personel.kaydet()
alert(personel.ad)
alert(personel.soyad)
