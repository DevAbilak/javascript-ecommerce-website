let calculation = localStorage.getItem('calculation') || '';

      function updateCalculation(character) {
        calculation += character;
        document.querySelector('.js-display')
          .innerHTML = `${calculation}`;
      }

      function clearDisplay() {
        localStorage.removeItem('calculation');
        calculation ='';
        document.querySelector('.js-display')
          .innerHTML = '';
      }

      function evalCalculation() {
        calculation = eval(calculation);
        document.querySelector('.js-display')
          .innerHTML = `${calculation}`;
        localStorage.setItem('calculation' , calculation);
      }

      document.querySelector('.js-display')
        .innerHTML = `${calculation}`;