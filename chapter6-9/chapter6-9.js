var number = prompt("Enter Your Number for Airthmatic Expressions !! ")

document.write("Result:<br>");
document.write("The value of a is: " + number + "<br>");
document.write("........................................<br><br>");

document.write("The value of ++a is: " + (++number) + "<br>");
document.write("Now the value of a is: " + number + "<br><br>");

document.write("The value of a++ is: " + (number++) + "<br>");
document.write("Now the value of a is: " + number + "<br><br>");

document.write("The value of --a is: " + (--number) + "<br>");
document.write("Now the value of a is: " + number + "<br><br>");

document.write("The value of a-- is: " + (number--) + "<br>");
document.write("Now the value of a is: " + number + "<br>");


var greetings = prompt("Enter your Name")
document.write("Hello" + greetings)




var a = 2, b = 1;
document.write("Initial value of a: " + a + "<br>");
document.write("Initial value of b: " + b + "<br><br>");

var step1 = --a;
document.write("The value of --a is: " + step1 + "<br>");
document.write("Now the value of a is: " + a + "<br><br>");

var step2 = --b;
document.write("The value of --b is: " + step2 + "<br>");
document.write("Now the value of b is: " + b + "<br><br>");

var step3 = ++b;
document.write("The value of ++b is: " + step3 + "<br>");
document.write("Now the value of b is: " + b + "<br><br>");

var step4 = b--;
document.write("The value of b-- is: " + step4 + "<br>");
document.write("Now the value of b is: " + b + "<br><br>");

var result = step1 - step2 + step3 + step4;
document.write("<hr>");
document.write("Final result of expression <code>--a - --b + ++b + b--</code> is: " + result + "<br>");
document.write("Final value of a: " + a + "<br>");
document.write("Final value of b: " + b + "<br>");

let subject1 = prompt("Enter first subject name:");
let subject2 = prompt("Enter second subject name:");
let subject3 = prompt("Enter third subject name:");

const totalMarksPerSubject = 100;

let obtained1 = parseInt(prompt("Enter obtained marks for " + subject1));
let obtained2 = parseInt(prompt("Enter obtained marks for " + subject2));
let obtained3 = parseInt(prompt("Enter obtained marks for " + subject3));

let totalObtained = obtained1 + obtained2 + obtained3;
let totalMarks = totalMarksPerSubject * 3;
let percentage = ((totalObtained / totalMarks) * 100).toFixed(2);

document.write("<h2>Result Summary</h2>");
document.write("<table border='1' cellspacing='0' cellpadding='10'>");
document.write("<tr><th>Subject</th><th>Total Marks</th><th>Obtained Marks</th><th>Percentage</th></tr>");
document.write("<tr><td>" + subject1 + "</td><td>100</td><td>" + obtained1 + "</td><td>" + ((obtained1 / 100) * 100).toFixed(2) + "%</td></tr>");
document.write("<tr><td>" + subject2 + "</td><td>100</td><td>" + obtained2 + "</td><td>" + ((obtained2 / 100) * 100).toFixed(2) + "%</td></tr>");
document.write("<tr><td>" + subject3 + "</td><td>100</td><td>" + obtained3 + "</td><td>" + ((obtained3 / 100) * 100).toFixed(2) + "%</td></tr>");
document.write("<tr><th>Total</th><th>" + totalMarks + "</th><th>" + totalObtained + "</th><th>" + percentage + "%</th></tr>");
document.write("</table>");