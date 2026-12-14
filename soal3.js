const prompt = require('prompt-sync')();
let a = prompt('Masukkan angka pertama: ');
if (a %10 === 0) {
    console.log(a + ' adalah kelipatan 10');
}else {
    console.log(a + ' bukan kelipatan 10');
}