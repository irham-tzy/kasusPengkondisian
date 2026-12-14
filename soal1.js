const prompt = require('prompt-sync')();
let a = prompt('Masukkan angka pertama: ');
if (a % 2 === 0) {
    console.log(a + ' adalah bilangan genap');
} else {
    console.log(a + ' adalah bilangan ganjil');
}