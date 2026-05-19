let expression = "";

function addToExp(value) {
  expression += value;
  document.getElementById("expression").textContent = expression;
}

function clearAll() {
  expression = "";
  document.getElementById("expression").textContent = "";
  document.getElementById("result").textContent = "0";
}

function deleteLast() {
  expression = expression.slice(0, -1);
  document.getElementById("expression").textContent = expression;
}

function calculate() {
  if (expression === "") return;

  try {
    const answer = eval(expression);
    document.getElementById("result").textContent = answer;
    expression = String(answer);
  } catch (e) {
    document.getElementById("result").textContent = "خطأ";
    expression = "";
  }
}

document.addEventListener("keydown", (e) => {
  if (e.key >= "0" && e.key <= "9") addToExp(e.key);
  if (e.key === "+") addToExp("+");
  if (e.key === "-") addToExp("-");
  if (e.key === "*") addToExp("*");
  if (e.key === "/") addToExp("/");
  if (e.key === ".") addToExp(".");
  if (e.key === "%") addToExp("%");
  if (e.key === "Enter")     calculate();
  if (e.key === "Backspace") deleteLast();
  if (e.key === "Escape")    clearAll();
});
