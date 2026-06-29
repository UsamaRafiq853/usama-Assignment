function showEx4Solution() {
  const ex4Input = document.getElementById("ex4-input").value;
  document.getElementById("ex4-output").innerText = result(ex4Input);
}

function result(inputStr) {
  const [factors, multiples] = inputStr
    .split(" : ")
    .map(str => str.trim().split(/\s+/).map(Number));

  const totalSum = multiples.reduce((sum, num) => {
    const isMultiple = factors.some(f => num % f === 0);
    return isMultiple ? sum + num : sum;
  }, 0);

  return `${totalSum} : ${factors.join(" ")} : ${multiples.join(" ")}`;
}