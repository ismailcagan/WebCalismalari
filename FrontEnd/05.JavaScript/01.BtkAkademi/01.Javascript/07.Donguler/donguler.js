dizi = ["a", "b", "c"]

for (let i = 1; i <= 10; i++) {
    //alert(dizi[i])
}
/*+++++++++++++++++++++++++++++++*/

for (i of dizi) {
    // alert(i)
}

/*++++++++++++++++++++++++++++++++++++++++*/

let j = 0
while (j < dizi.length) {
    //alert(dizi[j]);
    j++;
}

/*++++++++++++++++++++++++++++++ */
dizi.forEach(function(i) {
    alert(i)
});
