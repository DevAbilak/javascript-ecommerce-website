const addToCart =() => {
  let isClicked = false;
  if (!isClicked) {
  document.querySelector('.js-confirmation')
    .innerHTML = 'Added';
  
  timeoutId = setTimeout(() => {
    document.querySelector('.js-confirmation')
    .innerHTML = '';
  } , 2000);
  isClicked = true;
  } else {
    clearTimeout(timeoutId);
    document.querySelector('.js-confirmation')
    .innerHTML = 'Added';
  
  timeoutId = setTimeout(() => {
    document.querySelector('.js-confirmation')
    .innerHTML = '';
  } , 2000);
  }
}

document.querySelector('.js-add-button')
  .addEventListener('click' , addToCart);