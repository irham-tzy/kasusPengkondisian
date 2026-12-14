const prompt = require('prompt-sync')();
let a = prompt('Masukkan angka pertama: ');
let b = prompt('Masukkan angka kedua: ');
if (a > b) {
    console.log(`
nilai terbesar adalah ${a}
dan yang terkecil adalah ${b}`);
} else if (a < b) {
    console.log(`
nilai terbesar adalah ${b}
dan yang terkecil adalah ${a}`);
} else {
    console.log('kedua nilai sama');
}