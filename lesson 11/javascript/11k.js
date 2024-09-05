function countPositive(array) {
  let result = 0;
  for (let i = 0; i < array.length; i++) {
    if (array[i] > 0) {
      result += 1;
      
    } 
  }
  console.log(result);
}

countPositive([1,-3,5]);
countPositive([-2 ,3, -5, 7, 10]);