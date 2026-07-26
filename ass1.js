//q1
let q1 = "123";
q1=Number(q1);
q1+= 7;
console.log(q1);


//q2
let q2 = 0;
if (q2== false) {
    console.log("invalid");
}



//q3
for (let i = 1; i <= 10; i++) {
    if (i % 2 == 0) {continue;}
    console.log(i);
}



//q4
let q4=[1, 2, 3, 4, 5];
console.log(q4.filter((num) => num % 2 === 0));



//q5
let gg1 = [1, 2, 3];
let gg2 = [4, 5, 6];
let gg3 = [...gg1, ...gg2];
console.log(gg3);



//q6
let q6 = 2;
switch (q6) {
    case 1:
        console.log("sunday");
        break;
    case 2:
        console.log("monday");
        break;
    case 3:
        console.log("tuesday");
        break;
    case 4:
        console.log("wednesday");
        break;
    case 5:
        console.log("thursday");
        break;
    case 6:
        console.log("friday");
        break;
    case 7:
        console.log("saturday");
        break;
        
}



//q7
let q7 = ["a", "ab", "abc"];
console.log(q7.map(function ay7agaya3am (str) { return str.length; }));


//q8
let q8 = 15;
if (q8 % 3 === 0 && q8 % 5 === 0) {
    console.log("divisible by both");
}



//q9
let q9 = () => {let messi = 5;
    console.log(messi**2);
}
q9();



//q10
const person = {
    name: "John",
    age: 25 
};
function ahmed({ name, age }) {
    console.log(name + " is " + age + " years old");
}
ahmed(person);



//q11
let a =1;
let b =2;
let c =3;
let d =4;
let e =5;
function q11(a, b, c, d, e) {
    console.log(a + b + c + d + e);
}
q11(a, b, c, d, e);




//q12 
function wait() {
  return new Promise(resolve => {
    setTimeout(() => {
      resolve('Success');
    }, 3000);
  });
}



//q13
let q13 = [1, 3, 7, 2,4];
console.log(q13.find((num) => num > 6));



//q14 
let q14 = {name: "John", age: 30, };

function getKeys(q14) {
  return Object.keys(q14);
}
console.log(getKeys(q14));


//q15 
let q15 = "The quick brown fox";

function getWords(q15) {
  return q15.split(" ");
}
console.log(getWords(q15));



//essay

//q1
// foreach: its a array method that works only on Arrays It doesnt support break and continue or async/await
//forof: a loop statement that works on any iterable





//q2
//1) hoisting moves variables to the top of their scope before running code
//console.log(x); 
//let x = 5;

//2) TDZ its the area from the start of the scope until variable declared
//1
//2
//3
//the area of this three lines are examples of TDZ 
//4 let x = 5;
//5 console.log(x);



//q3)
//== Compares values only after converting their types if they dont match
// 5== "5" true
//=== Compares values and types without converting them
// 5=== "5" false




//q4) 
//try: Runs code that might fail
//catch: Runs code if try fails
//Async tasks often fail so try/catch prevents unhandled promise rejections and leads to more reliable code with async/await




//q5) 
//1) conversion i write the code to change type 
//let x = "123"; 
//let y = Number(str); 
//console.log(typeof y); number

//2) coercion js automatically converts type when needed
//let x = "123"; 
//let y = 7; 
//console.log(x + y); // "1237" string

