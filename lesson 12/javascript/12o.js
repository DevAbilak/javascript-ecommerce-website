function removeEgg(foods) {
  let result = [];
  let trash = [];
  foods.filter((value) => {
    if (trash.length < 2) {
      if (value !== 'egg') {
        result.push(value);
      } else {
        trash.push(value);
      }
    } else {
      result.push(value);
    }
    
  })
  console.log(result);
}
removeEgg(['egg','apple','egg','egg','ham']);