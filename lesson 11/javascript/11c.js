function arraySwap(array) {
  let lastValue = array.length - 1;
  let swap = array[0];
  array[0] = array[lastValue];
  array[lastValue] = swap;
  console.log(array);
}

arraySwap([1,20,22,24,5]);
arraySwap(['hi','hello','good']);