let display = document.getElementById("display");
let buttons = document.querySelectorAll("button");

let inputValue = "";

buttons.forEach(button => {
  button.addEventListener("click", e => {
    let btnValue = e.target.innerText;

    if (btnValue === "=") {
      try {
        inputValue = eval(inputValue); 
        display.value = inputValue;
      } catch {
        display.value = "Error";
        inputValue = "";
      }
    } 
    else if (btnValue === "A/C") {
      inputValue = "";
      display.value = "";
    } 
    else if (btnValue === "DEL") {
      inputValue = inputValue.slice(0, -1);
      display.value = inputValue;
    } 
    else {
      inputValue += btnValue;
      display.value = inputValue;
    }
  });
});
