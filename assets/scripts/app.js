//import { apiKey } from "./util.js";
// import * as util from "./util.js";

// console.log(util);

const user = {
  name: "Leo",
  greet() {
    return "Hello " + this.name;
  },
};

// console.log(user.name);
// console.log(user.greet());

// class User {
//   constructor(name, age) {
//     this.name = name;
//     this.age = age;
//   }

//   greet() {
//     return "Hi, Im " + this.age;
//   }
// }

// const user1 = new User("leo", 39);
// console.log(user1);
// console.log(user1.greet());

const hobbies = ["programming", "reading", "gym"];
hobbies.push("cooking");
console.log(hobbies);

const index = hobbies.findIndex((item) => item === "cooking");
console.log(index);

const editedHobbies = hobbies.map((item) => item + "!");
console.log(editedHobbies);

const objects = hobbies.map((item) => ({ text: item }));
console.log(objects);

const numbers = [1, 2, 3];

function transformToObjects(numberArray) {
  // Todo: Add your logic
  // should return an array of objects
  return numberArray.map((item) => ({ val: item }));
}

console.log(transformToObjects(numbers));
