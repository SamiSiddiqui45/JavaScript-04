q1

let cityName=prompt("enter any city");
if(cityName==="karachi"){
    alert("welocme to city of lights");
}

q2
let gender=prompt("enter a geneder");
if(gender==="male"){
    alert("good morning sir");
}else if(gender==="female"){
    alert("good morning maam");
}

q3
let trafficColor=prompt("enter any color");

if(trafficColor==="Red"){
    alert("Must Stop");
}else if(trafficColor==="Yellow"){
    alert("Ready to move");
}else if(trafficColor==="Green"){
    alert("Move now");
}

q4
let fuelInput=Number(prompt("enter remainig fuel in a car"));

if(fuelInput<0.25){
    alert("please refill the fuel in your car");
}else{
    alert("there is a fuel in a car");
}

q5
a.
var a = 4;
if (++a === 5){
  alert("given condition for variable a is true");
}

b.
var b = 82;
if (b++ === 83){
  alert("given condition for variable b is true");
}//no output is 

c.
var c = 12;
if (c++ === 13){
  alert("condition 1 is true");
}
if (c === 13){
  alert("condition 2 is true");
}
if (++c < 14){
  alert("condition 3 is true");
}
if (c === 14){
  alert("condition 4 is true");
}

d.
var materialCost = 20000;
var laborCost = 2000;
var totalCost = materialCost + laborCost;
if (totalCost === laborCost + materialCost){
  alert("The cost equals");
}

e.
if (true){
  alert("True");
}
if (false){
  alert("False");
}

f.
if ("car" < "cat"){
  alert("car is smaller than cat");
}


q6
let subject1=Number(prompt("enter a number"));
let subject2=Number(prompt("enter a number"));
let subject3=Number(prompt("enter a number"));

let marksObtianed=subject1+subject2+subject3;

let totalMarks=300

let percentage=marksObtianed / totalMarks* 100;

let grade;

let remarks;

console.log(totalMarks);
console.log(marksObtianed);
console.log("percentage");

if(percentage>=80){
    grade="A-one";
    remarks="Excellent";
    console.log("percentage");
    console.log(grade);
    console.log("remarks");
}else if(percentage>=70){
    grade="A";
    remarks="Good";
    console.log("percentage");
    console.log(grade);
    console.log("remarks");
}else if(percentage>=60){
    grade="B";
    remarks="you need to improve";
    console.log("percentage");
    console.log(grade);
    console.log("remarks");
}else if(percentage<60){
    grade="improve";
    remarks="you need to improve";
    console.log("percentage");
    console.log(grade);
    console.log("remarks");
}

q7
let secretNumber=7;
let guessNumber=Number(prompt("enter a number"));

if(secretNumber===guessNumber){
    console.log("Bingo! Correct answer");
}else if(guessNumber+1===secretNumber){
    console.log("close enough to correct answer");
}

q8
let givenNumber=Number(prompt("enter a number"));

if(givenNumber%3===0){
    console.log("the number is divisible by 3");
}else{
    console.log("number is not divisibe by 3");
}

q9
let givenNumber=Number(prompt("enter a number"));
if(givenNumber%2===0){
    console.log("given number is even");
}else if(givenNumber%2!=0){
        console.log("given number is odd");
}

q10
let tempInput=Number(prompt("enter a temp"));
if(tempInput>40){
    console.log("It is too hot outiside");
}else if(tempInput>30){
    console.log("the weather today is normal");
}else if(tempInput>20){
    console.log("today,s weather is cool");
}else if(tempInput>10){
    console.log("omg!today,s weather is cool");
}

q11
let firstNumber=Number(prompt("enter a number"));
let secondNumber=Number(prompt("enter a number"));
let operator=prompt("enter a number");
let result;

if(operator==="+"){
    result=firstNumber+secondNumber;
}else if(operator==="-"){
    result=firstNumber-secondNumber;
}else if(operator==="*"){
    result=firstNumber*secondNumber;
}else if(operator==="%"){
    result=firstNumber/secondNumber;
}else{
    console.log("invalid operator")};
console.log(result);
