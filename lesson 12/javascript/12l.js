function countPositive(num) {
  let result = 0;
  num.forEach((num) => {
    if (num > 0) {
      result++;
    }
  });
  return result;
}

console.log(countPositive([1,-3,5]));
console.log(countPositive([-2,3,-5,7,10]));