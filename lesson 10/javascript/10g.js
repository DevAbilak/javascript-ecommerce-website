function clicked(className) {
  const buttonElement = document.querySelector(`.${className}`).classList.contains('is-toggled');
  if (buttonElement) {
    document.querySelector(`.${className}`).classList.remove('is-toggled');
  } else{
    checkToggle();
    document.querySelector(`.${className}`).classList.add('is-toggled');
  }
}

function checkToggle() {
  const previousButtonElement = document.querySelector('.is-toggled');
  if (previousButtonElement) {
    previousButtonElement.classList.remove('is-toggled');
  } 
}