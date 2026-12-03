
// Student details
let name = "Rahul";

let python = 85;
let maths = 75;
let web = 90;

// Calculate total and percentage
let total = python + maths + web;

let percentage = total / 3;

console.log("Student Name:", name);
console.log("Total Marks:", total);
console.log("Percentage:", percentage);

// Calculate Grade
if (percentage >= 75) {
    console.log("Grade A");
}
else if (percentage >= 60) {
    console.log("Grade B");
}
else if (percentage >= 40) {
    console.log("Grade C");
}
else {
    console.log("Fail");
}

// Scholarship eligibility
if (percentage > 80 &&
    python > 60 &&
    maths > 60 &&
    web > 60) {

    console.log("Eligible for scholarship");
}
else {
    console.log("Not eligible for scholarship");
}

// Even numbers from 1 to 20
let sum = 0;

for (let i = 1; i <= 20; i++) {

    if (i % 2 == 0) {
        console.log(i);
        sum = sum + i;
    }
}

console.log("Sum of even numbers:", sum);

