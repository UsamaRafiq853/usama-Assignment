let parse = (i) => {
  let o = parseInt(i);
  if (isNaN(o)) throw "NaN";
  return o;
};

function showEx5Solution() {
  const ex5Input = document.getElementById("ex5-input").value;
  document.getElementById("ex5-output").innerText = solve(ex5Input);
}

function solve(input) {
  const parts = input.split(" : ");
  if (parts.length !== 2) {
    return `corrupt : ${input}`;
  }

  const [left, right] = parts;

  const getValidNums = (str) => 
    str.trim().split(/\s+/).reduce((acc, val) => {
      try {
        acc.push(parse(val));
      } catch (e) {
      }
      return acc;
    }, []);

  const factors = getValidNums(left);
  const numbers = getValidNums(right);

  if (factors.length === 0) {
    return `corrupt : ${input}`;
  }

  const totalSum = numbers.reduce((sum, num) => {
    const isMultiple = factors.some(f => num % f === 0);
    return isMultiple ? sum + num : sum;
  }, 0);

  return `${totalSum} : ${input}`;
}