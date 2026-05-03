function palindromo(palabra) {
  const palabraLimpia = palabra.toLowerCase();
  const alReves = palabraLimpia.split('').reverse().join('');
  return palabraLimpia === alReves;
}
module.exports = { palindromo };