function minMax(array) {
  const result = {
    min: 0,
    max: 0
  };

  if (array.length === 0) {
    result.min = null;
    result.max = null;
  } else if (array.length === 1) {
    result.min = array[0];
    result.max = array[0];
  }
  else {
    for (let i = 0; i < array.length; i++) {
      if (result.max < array[i]) {
        result.max = array[i];
      } 
  
      if (result.min > array[i]) {
        result.min = array[i];
      } 
    }
  }
  console.log(result);
}


minMax([1,-3,5]);
minMax([-2 ,3, -5, 7, 10]);
minMax([]);
minMax([3]);