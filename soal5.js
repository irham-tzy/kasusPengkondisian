const prompt = require("prompt-sync")();
let nilai = prompt("Masukkan nilai: ");

if (nilai >= 90) {
    console.log("Nilai A");
}else if (nilai >= 80) {
    console.log("Nilai B");
}else if (nilai >= 75) {
    console.log("Nilai C");
}else if (nilai >= 60) {
    console.log("Nilai D");
}else {
    console.log("Nilai E");
}