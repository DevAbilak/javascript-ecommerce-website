const add = function() {
  console.log(2+3);
}

function runTwice(fun) {
  fun();
  fun();
}

add();
runTwice(function () {
  console.log('12b');
})
runTwice(add);