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

class User {
  constructor(name, age) {
    this.name = name;
    this.age = age;
  }

  greet() {
    return "Hi, Im " + this.age;
  }
}

const user1 = new User("leo", 39);
console.log(user1);
console.log(user1.greet());
