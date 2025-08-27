var one = document.getElementById('one')
var two = document.getElementById('two')
var three = document.getElementById('three')
var four = document.getElementById('four')
var five = document.getElementById('five')
var six = document.getElementById('six')
var seven = document.getElementById('seven')
var eight = document.getElementById('eight')
var nine = document.getElementById('nine')
var zero = document.getElementById('zero')
var add = document.getElementById('add')
var subtract = document.getElementById('subtract')
var multiply = document.getElementById('multiply')
var divide = document.getElementById('divide')
var dot = document.getElementById('dot')
var equal = document.getElementById('equal')
var number = document.getElementById('number')

function num(n) {
   document.getElementById("number").value += n;
}
function num(value) {
   document.getElementById('number').value += value;

}
function calculate() {
   let display = document.getElementById("number");
   try {
      display.value = eval(display.value); // try to evaluate the expression
   } catch (error) {
      display.value = "Error"; // if eval fails, show "Error"
   }
}

function cleardisplay(){

   document.getElementById('number').value="0"
}