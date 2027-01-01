//import { apiKey } from "./util.js";
// import * as util from "./util.js";

// console.log(util);

const user = {
  name: "Leo",
  greet() {
    return "Hello " + this.name;
  },
};

console.log(user.name);
console.log(user.greet());
