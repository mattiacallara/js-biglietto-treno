const pricePerKm = 0.21;

const kmAsString = prompt('Quanti km devi percorrere?');
const ageAsString = prompt('Quanti anni hai?')

const km = parseInt(kmAsString);
const age = parseInt(ageAsString);

const basePrice = km * pricePerKm;

let finalPrice;
if (age < 18) finalPrice = basePrice * .8;
else if (age >= 65) finalPrice = basePrice * .6;
else finalPrice = basePrice;

console.log(`final price: ${finalPrice.toFixed(2)}`);


