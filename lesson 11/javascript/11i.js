let resultArray =[];
function addNum(array , num) {
  for (let i = 0; i < array.length; i++) {
    resultArray[i] = array[i] + num;
  }
  console.log(resultArray);
}

addNum([1,2,3],2);
addNum([1,2,3],3);
addNum([-2,-1,0,99],2);