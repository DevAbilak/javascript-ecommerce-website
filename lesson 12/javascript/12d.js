const changeText = () => {
  setTimeout(() => {
    document.querySelector('.js-button')
     .innerHTML = 'Finished!';
   } , 1000);
   document.querySelector('.js-button')
    .innerHTML = 'Loading...';
}

document.querySelector('.js-button')
  .addEventListener('click' , changeText);

