function isMaximum(num) {
  const array = [3, 7, 2, 9, 5, 12, 6];
let largest = array[0];

for (let i = 1; i < array.length; i++) {
  if (array[i] > largest) {
    largest = array[i];
  }
}
console.log(largest);
return largest;
}
module.exports = isMaximum();
