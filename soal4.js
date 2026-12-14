const prompt = require('prompt-sync')();

let zat = prompt("Masukkan nama zat (air, batu, oksigen):");

if (zat.toLowerCase() == "air") {
    console.log("Air termasuk zat cair.");
} 
else if (zat.toLowerCase() == "batu") {
    console.log("Batu termasuk zat padat.");
} 
else if (zat.toLowerCase() == "oksigen") {
    console.log("Oksigen termasuk zat gas.");
} 
else {
    console.log("Zat tidak ditemukan.");
}