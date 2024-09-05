function searchString(array , string) {
  let index = 0;
  for (let i = 0; i < array.length; i++) {
    if (array[i] === string) {
      index = i;
      console.log(index);
      return;
    } 
  }
  if (index === 0) {
    console.log(-1);
  }
}

searchString(['hello','world','search','good'] , 'search');
searchString(['not','found'] , 'search');
searchString(['hello','world','search','good','search'] , 'search');