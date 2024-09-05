let messages = 2;
const addMessage = () => {
  if (messages === 0) {
    messages++;
    interval1 = setInterval(() => {
      document.title = 'App'
    } , 1000);
    
    interval2 = setInterval(() => {
      document.title = `(${messages}) New messages`
    } , 2000);
  } else{
    messages++;
  }
}

const removeMessage=() => {
    if (messages > 1) {
      messages--;
    } else if (messages === 1) {
      messages--;
      document.title = 'App';
      clearInterval(interval1);
      clearInterval(interval2);
    } 
}

document.querySelector('.js-add-button')
  .addEventListener('click',addMessage);
document.querySelector('.js-remove-button')
  .addEventListener('click', removeMessage);

interval1 = setInterval(() => {
  document.title = 'App'
} , 1000);

interval2 = setInterval(() => {
  document.title = `(${messages}) New messages`
} , 2000);



  








