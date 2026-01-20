console.log("Script loaded successfully!");

// SECTION 1: Objects and OOPS Thinking (Foundation)



// 	1.	Create a user object that stores name and email and has a login method which prints “User logged in”.

// class User {
//      constructor(name, email) {
//      this.name = name;
//      this.email = email;
//      }
     
//      login() {
//      console.log("User logged in");
//      }
// }

// let u1 = new User("khush", "k@gmail");
// 	2.	Imagine you now have 5 users.

// let u2 = new User("alice", "a@gmail");
// let u3 = new User("bob", "b@gmail");
// let u4 = new User("charlie", "c@gmail");
// let u5 = new User("dave", "d@gmail");
// First, think how you would manage them without using a class.
// Then convert the same logic using a class and observe how the code becomes cleaner. Write code for both approaches.
// 	3.	Create a product object that stores name and price and has a method which returns the final price after discount.
// class Product{
//      constructor(name, price){
//           this.name = name;
//           this.price = price;
//      }
//      finalPrice(discount){
//           return this.price - (this.price * discount / 100);
// }
// }

// let p1 = new Product("Laptop", 1000);
// console.log("Final price after discount: " + p1.finalPrice(10));

// The goal of this section is to understand why keeping data and behavior together makes code easier to manage.



// SECTION 2: Classes and Objects


// 	4.	Create a Car class with the following:
// brand
// speed
// class Car{
//      constructor(brand, speed){
//           this.brand = brand;
//           this.speed = speed;
//      }
//      drive(){
//           console.log(`${this.brand} is driving at ${this.speed} km/h`);
//      }
// }

// let c1 = new Car("Toyota", 120);
// c1.drive();
// a drive method that prints the car brand and speed
// 	5.	Create two different car objects from the same class and verify that their data is different.
// let c2 = new Car("Honda", 150);

// o/p is false Why?
// Because each object has its own memory space, even though they come from the same class.


// 	6.	Answer this in your own words:
// If classes did not exist, how would you write this logic and what problems might occur when the project becomes large?



// SECTION 3: Constructor and this keyword



// 	7.	Create a Student class whose constructor accepts name and roll number.
// Add a method introduce that prints both values.

// class Student{
//      constructor(name, mis){
//           this.name = name;
//           this.mis = mis;
//      }
//      details(){
//           return `Name: ${this.name}, MIS: ${this.mis}`;
//      }
// }

// let s1 = new Student("Khush", 12345);
// console.log(s1.details());
// 	8.	Inside the constructor, set values using this.
// Then try removing this and notice what error occurs and why.

// if we not use this then 
// Data is lost

// Object remains empty
// Student { }


// Methods return undefined


// 	9.	Create an object with two methods:
// One method using a normal function
// One method using an arrow function

// class Example {
//      normalFunction() {
//           console.log("Inside normal function, this is:", this);
//      }

//      arrowFunction = () => {
//           console.log("Inside arrow function, this is:", this);
//      }
// }
// let ex = new Example();
// ex.normalFunction();
// ex.arrowFunction();

// Inside both, print this and observe the difference.

// The goal is to clearly understand how this works and when it changes.

// SECTION 5: call, apply, bind



// 	13.	Create a function that prints this.name.
// 	14.	Create an object that contains a name property.

// Use call to run the function using the object

// let obj = { name: "Khush Mee" };
// function printName() {
//     console.log(this.name);
// }

// printName.call(obj); // Using call
// Use apply to run the function using the object

// let  obj = {
//      name: "Khush MeeNa"
// }

// function printName(a,g,h){
//      console.log(this.name,a,g,h);
// }

// printName.apply(obj,[1,2,333]); // Using apply
// Use bind to create a new function and then call it

// let obj = {
//      name:"khushMenna"
// }
// function printName(a,b,c){
//      console.log(this.name,a,b,c);
// }
// let boundFunction = printName.bind(obj,10,20,30); // Using bind
// boundFunction();
// 	15.	Borrow a method from one object and run it for another object using call.

let obj1 = {
     name: "Khush",
     greet: function() {
          console.log("Hello from " + this.name);
     }
}
let obj2 = {
     name: "MeeNa"
}

obj1.greet.call(obj2); // Borrowing greet method from obj1 and using it for obj2

// The goal is to understand how this can be manually controlled.

