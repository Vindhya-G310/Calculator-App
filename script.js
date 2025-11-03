//Accessing the Dom element
let input = document.getElementById("input");
let screen = document.querySelector("#screen");
let btn = document.querySelectorAll(".btn");
// console.log(btn);

const returnEval = (args) => {
  //return eval(arg);   this should not be done
  return eval(args);
  //   return eval(`use strict:(${args})`);
};

// To get access for all btn items

for (const item of btn) {
  //   console.log(item);
  item.addEventListener("click", (event) => {
    // console.log(event.target.innerText);
    let btnText = event.target.innerText;
    // console.log(btnText);

    //condition to erase screen if AC is clicked
    if (btnText === "AC") {
      screen.value = "";
      btnText = "";
      input.value = "";
    }
    if (btnText === "÷") {
      btnText = "/";
    }
    if (btnText === "+/-") {
      btnText = "";
      screen.value = -returnEval(screen.value);
    }
    if (btnText === "×") {
      btnText = "*";
    }

    screen.value = screen.value + btnText;
  });
}

const backspace = () => {
  //Substring(start index value(includes), end index value(excluded))

  screen.value = screen.value.substring(0, screen.value.length - 1);
};

function covertToEvalString(input) {
  //replace ^ symbol to **
  input = input.replace(/\^/g, "**");

  //replace square root to Math.sqrt
  input = input.replace(/√/g, "Math.sqrt");
  //to add paranthisis
  input = input.replace(/Math.sqrt(\d+)/g, "Math.sqrt($1)");

  return input;
}

const getresults = () => {
  try {
    input.value = screen.value;

    screen.value = returnEval(covertToEvalString(screen.value));
  } catch (error) {
    screen.value = "NAN ";
  }
};

const calculatePercentage = () => {
  //screen.value=600
  //after giving %
  //screen.value=600/100
  try {
    input.value = `${screen.value}%`;
    screen.value = returnEval(screen.value) / 100;
  } catch (error) {
    screen.value = "NAN ";
  }
};

const inverse = () => {
  try {
    input.value = `1/${screen.value}`;
    screen.value = 1 / returnEval(screen.value);
  } catch (error) {
    screen.value = "NAN ";
  }
};

const clearExpression = () => {
  //58+564+76   CE =  58+546+
  const currentExpr = screen.value;
  let lastExpr = "";
  //lets  use regex to find the last numericwl ecpression
  let regex = /(\d+(\.\d+)?|(\.\d+))\s*$/;
  let match = currentExpr.match(regex);
  if (match) {
    lastExpr = match[0].trim(); //trimimg the spce after clearing an ex
  }
  screen.value = currentExpr.replace(lastExpr, "").trim();
};
