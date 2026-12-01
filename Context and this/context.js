// Run this in a Browser console:
/*let mySkill = "MERN";
console.log(mySkill); */

// In Node.js, "Global" is our context
/*global.appName = "Skill-swap";

function showGlobal() {
    console.log(appName); // Accessing it directly
    console.log(global.appName) // Accessing it through global object
}
showGlobal(); */

// The method call
/*const developer = {
    name: "Faizan Habib",
    greet: function() {
        // 'this' refers to the developer object   
        console.log(`Hi, I'm ${this.name}`);
    }
}
developer.greet();

const shoutName = developer.greet;

shoutName();

// Arrow functions (The Exception) - You've likely used arrow functions () => {} in your React components.
 const user = {
    name: "Faizan Habib",
    hobbies: ["Coding", "MERN"],
    showHobbies: function() {
        this.hobby.forEach((hobby)=>{
            // Arrow function uses "this" from showHobbies
            console.log(`${this.name} likes ${this.hobbies}`);
        });
    }
};

user.showHobbies();
*/
/*const myApp = {
  title: "Skill-swap",

  // Test: regular function
  textregular: function () {
    setTimeout(function () {
      console.log("--- Regular function result ---");
      console.log("Title is:", this.title);
    }, 2000);
  },

  // Arrow Function
  testArrow: function () {
    setTimeout(() => {
      console.log("--- Arrow function result ---");
      console.log("Title is:", this.title);
    }, 3000);
  },
  testRegularFixed: function () {
    const self = this; // Save the reference to the object
    setTimeout(function () {
      console.log("Fixed Title:", self.title); // Use the save reference
    }, 4000);
  },
};

myApp.textregular();
myApp.testArrow();
myApp.testRegularFixed();*/

// Regula function
/*const user = {
    name: "Faizan Habib",
    status: "Offline",
    goOnline: function() {
      setTimeout(function() {
        // ERROR: 'this' here refers in the Timeout/Global object, not 'user'
        this.status = "Online";
        console.log(`${this.name} is now ${this.status}`);
      }, 2000);
    }
};
user.goOnline();*/

// Arrow Function
/*const user = {
  user: "Faizan Habib",
  status: "Online",
  goOnline: function() {
    setTimeout(() => {
      // ERROR: 'this' inherits form goOnline(), which points to 'user'
      this.status = "Online";
      console.log(`${this.name} is now ${this.status}`);
    }, 2000);
  }
};
user.goOnline();*/

// In a React-like scenario
/*class Profile {
  constructor(name) {
    this.name = name;
  }

  // Arrow function ensures 'this' always points to the Profile instance
  handleClick = () => {
    console.log("Clicked by:", this.name);
  }
}

// Create the instance
const myProfile = new Profile("Faizan Habib");

// Call the method
myProfile.handleClick();

const detachedClick = myProfile.handleClick;

// Even though it's "detached" from the object...
detachedClick();
// It still prints: "Clicked by: Faizan Habib" */

// .call() - "Call it immediatly" - The .call() method executes the function right away. The first argument you pass is what you want this to be. Any other arguments are passed individually.
/*const person1 = { name: "Faizan Habib" };
const person2 = { name: "Syed Hussain Zaidi"}

function introduce(skill) {
  console.log(`Hi, I'm ${this.name} and specialize in ${skill}`);
}

// Manually pointing 'this' to person1
introduce.call(person1, "MERN");

introduce.apply(person2, ["Frontend Developer"]);*/

// .bind() - "Save it for later"
const dev = {
  name: "Faizan Habib",
  getROle: function() {
    console.log(this.name)
  }
};

const unboundGetRole = dev.getROle;
unboundGetRole();
// unboundGetRole(); // Error! 'this' is lost.

const boundGetRole = dev.getROle.bind(dev);
boundGetRole(); // Success! It's locked to 'dev' forever