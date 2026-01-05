const input = document.getElementById("inputBox");

const buttons = document.querySelectorAll("button");

let expression = "";

const buttonArray = Array.from(buttons);

buttonArray.forEach((button) => {
  button.addEventListener("click", (event) => {

    const buttonText = event.target.innerText;

    if (buttonText === "=") {
      try {
        expression = eval(expression);
        input.value = expression;
      } catch {
        input.value = "Error";
        expression = "";
      }
    }

    else if (buttonText === "AC") {
      expression = "";
      input.value = "";
    }

    else if (buttonText === "DEL") {
      expression = expression.slice(0, -1);
      input.value = expression;
    }

    else {
      expression += buttonText;
      input.value = expression;
    }
  });
});
