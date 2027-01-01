let string = "";

let buttons = document.querySelectorAll('.button');
let input = document.querySelector('input');

Array.from(buttons).forEach((button) => {
  button.addEventListener('click', (e) => {

    let value = e.target.innerHTML;

    if (value == '=') {
      try {
        if (string !== "") {
          string = eval(string);
          input.value = string;
        }
      } catch {
        input.value = "Error";
        string = "";
      }
    }

    else if (value == 'C') {
      string = "";
      input.value = string;
    }

    else {
      string = string + value;
      input.value = string;
    }

  });
});

let newNumber = "0123456789+-*/%.";

document.addEventListener('keydown', (e) => {

  e.preventDefault();

  if (e.key == 'Enter' || e.key == '=') {

    try {
      if (string !== "") {
        string = eval(string);
        input.value = string;
      }
    } catch {
      input.value = "Error";
      string = "";
    }

  }

  else if (e.key == 'Backspace') {
    string = string.slice(0, -1);
    input.value = string;
  }

  else if (e.key == 'Escape') {
    string = "";
    input.value = string;
  }

  else if (newNumber.includes(e.key)) {
    string = string + e.key;
    input.value = string;
  }

});