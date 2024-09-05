function addOne(array) {
  let resultArray = [];
  for (let i = 0; i < array.length; i++) {
    resultArray[i] = array[i] +1;
  }
  console.log(resultArray);
}

addOne([1,2,3]);
addOne([-2,-1,0,99]);
