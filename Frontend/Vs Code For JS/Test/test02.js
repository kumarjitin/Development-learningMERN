let barr = [23, 5, 734, 8, 34];
function greater(barr) {
    let a = -999999;
    for (let i = 0; i < barr.length; i++) {
        if (barr[i] > a) {
            a = barr[i];
        }
    }
    return a;
}
function search() {
    let a = -999999;
    let b = 0;
    
    for (let i = 0; i < barr.length; i++) {
        if (barr[i] > a) {
            a = barr[i];
            b = i;
        }

    }
    return b;

}
console.log("greatest no is", greater(barr));
console.log("greatest no's index is", search(barr));
