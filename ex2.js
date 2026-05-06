// Exercise 1 - Project Euler Question 1
function ex1() {

  let total = 0;

  // Find multiples of 3 or 5 below 1000
  for (let number = 1; number < 1000; number++) {

    if (number % 3 === 0 || number % 5 === 0) {
      total += number;
    }
  }

  alert("Final Answer: " + total);
}


// Exercise 2 - Custom multiples calculator
function ex2() {

  // Get values from input fields
  let firstNumber = Number(document.getElementById("a").value);

  let secondNumber = Number(document.getElementById("b").value);

  let limit = Number(document.getElementById("n").value);

  let result = 0;

  // Calculate sum of multiples
  for (let count = 1; count < limit; count++) {

    if (count % firstNumber === 0 || count % secondNumber === 0) {
      result += count;
    }
  }

  alert(
    "The total sum of multiples of " +
    firstNumber +
    " and " +
    secondNumber +
    " below " +
    limit +
    " is: " +
    result
  );
}