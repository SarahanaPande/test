let count = 1;

function increment() {
  count = count + 1;
  document.getElementById("counter").innerHTML = count;
}

function decrement() {
  count = count - 1;
  document.getElementById("counter").innerHTML = count;
}
