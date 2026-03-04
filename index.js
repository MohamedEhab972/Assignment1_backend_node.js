// Part 1: Coding Questions

// Q1
const x = "123";
console.log(Number(x) + 7);

// Q2
function check(params) {
  if (!params) {
    return "Invalid";
  }
  return "Valid";
}

// Q3
for (let i = 1; i < 10; i += 2) {
  console.log(i);
}

// Q4
const arr = [1, 2, 3, 4, 5].filter((item) => item % 2 === 0);
console.log(arr);

// Q5
const arr1 = [1, 2, 3];
const arr2 = [4, 5, 6];
const arr3 = [...arr1, ...arr2];
console.log(arr3);

// Q6
const day = 1;

switch (day) {
  case 1:
    console.log("Sunday");
    break;
  case 2:
    console.log("Monday");
    break;
  case 3:
    console.log("Tuesday");
    break;
  case 4:
    console.log("Wednesday");
    break;
  case 5:
    console.log("Thursday");
    break;
  case 6:
    console.log("Friday");
    break;
  case 7:
    console.log("Saturday");
    break;
  default:
    console.log("Invalid day");
    break;
}

// Q7
const arr4 = ["a", "ab", "abc"].map((el) => el.length);
console.log(arr4);

// Q8
function check35(number) {
  if (number % 3 === 0 && number % 5 === 0) {
    return "Divisible by both";
  }
  return "Not divisible by both";
}

// Q9
const square = (param) => {
  return param ** 2;
};

// Q10
const person = { name: "John", age: 25 };

function destructing(params) {
  const { name, age } = params;
  return `${name} is ${age} years old`;
}

//  Q11
function sum(...params) {
  let total = 0;
  for (let i = 0; i < params.length; i++) {
    total += params[i];
  }
  return total;
}

// Q12
const pro = () => {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      resolve("Success");
    }, 3000);
  });
};

pro()
  .then((res) => {
    console.log(res);
  })
  .catch((err) => {
    console.log(err);
  });

// Q13
function largest(params) {
  let largest = 0;
  for (let i = 0; i < params.length; i++) {
    if (params[i] > largest) {
      largest = params[i];
    }
  }
  return largest;
}

// Q14
function getKeys(obj) {
  return Object.keys(obj);
}

// Q15
function splits(params) {
  if (typeof params === "string") {
    return params.split(" ");
  }
  return params;
}

// Part 2: Essay Questions

// 1)
/* 
1- forEach is mainly used with arrays and is good for simple looping. You can’t use break or continue with it, and it doesn’t work well with await.
2- for of works with any iterable, and you can use break, continue, and even await inside it.
*/

// 2)
/* 
Hoisting means JavaScript moves variable declarations to the top of their scope before running the code. 
With var, the variable is hoisted and initialized with undefined. With let and const, they are hoisted
too, but you can’t use them before their declaration. That period is called the Temporal Dead Zone (TDZ),
and accessing them there causes a ReferenceError.
 */

// 3)
// == compares values after converting their types if needed.
// === compares both value and type without converting anything.

// 4)
/*
 try-catch is used to handle errors. Code inside try runs normally, and if an error happens, it moves
 to catch. In async operations, it’s important because it helps handle rejected promises and prevents 
 the app from crashing.
*/

// 5)
/* 
Type conversion is when I manually changes a value’s type, like using Number("10").
Type coercion happens automatically by JavaScript, "12" + 5 = "125".
*/
