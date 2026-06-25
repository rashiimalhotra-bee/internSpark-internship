let screen = document.getElementById('screen');
let buttons = document.querySelectorAll('.btn');

let currentInput = '';

buttons.forEach(button => {
  button.addEventListener('click', () => {
    let value = button.innerText;
    
    // Clear button
    if (value === 'C') {
      currentInput = '';
      screen.value = '';
    }
    
    // Backspace button
    else if (value === '⌫') {
      currentInput = currentInput.slice(0, -1);
      screen.value = currentInput;
    }
    
    // Equal button
    else if (value === '=') {
      try {
        currentInput = eval(currentInput).toString();
        screen.value = currentInput;
      } catch {
        screen.value = 'Error';
        currentInput = '';
      }
    }
    
    // Number/Operator button
    else {
      currentInput += value;
      screen.value = currentInput;
    }
  });
});