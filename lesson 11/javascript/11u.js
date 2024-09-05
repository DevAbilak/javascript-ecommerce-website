function removeEgg(array) {
  let result = [];
  let test = []
  const foods = array.slice().reverse();
  for (let i = 0; i < foods.length; i++) {
    if (foods[i] === 'egg') {
      test.push(foods[i]);
      if (test.length < 3) {
        continue;
      } else{
        result.push(foods[i]);
      }
    } else{
      result.push(foods[i]);
    }
  }
  console.log(result.reverse());
}

removeEgg(['egg','apple','egg','egg','ham']);