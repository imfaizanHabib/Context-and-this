let mySkill = "Reactjs";
console.log("React");

// In Node.js "Global" is our context
global.appName = "SkillSwap";

function showGlobal() {
    console.log(appName) // Accessing it directly
    console.log(global.appName) // Accessing it through global object
}
showGlobal();

// The method Calling
const developer = {
    name: "Faizan Habib",
    greet: function() {
        // 'this' refers to the developer object
        console.log(`Hi, i am ${this.name}`);
    }
}
developer.greet()

const shoutName = developer.greet;

shoutName();
// Arrow functions (The Exception) - You've likely used arrow functions () => {} in your React components. 
const user = {
    name: "Faizan Habib",
    hobby: ['Coding', 'MERN'],

    showHobbies: function() {
        this.hobby.forEach((hobby) => {
            // Arrow function uses 'this' from showHobbies
            console.log(`${this.name} like ${this.hobbies}`);
        })
    }
}
user.showHobbies()

const myApp = {
    title: 'Skill-Swap',
    textRegular: textRegular,
    testArrow: testArrow,
    testRegularFixed: testRegularFixed,
}

// test: regular functionz
function  textRegular() {
    setTimeout(function () {
      console.log("--- Regular function result ---");
      console.log("Title is:", this.title);
    }, 2000);
}

// Arrow Function
function testArrow() {
    setTimeout(() => {
        console.log("---Test Arrow Function---");
        console.log("Title is:", this.title);
    }, 3000);
}

function testRegularFixed() {
    const self = this; // Save the reference to the object
    setTimeout(function() {
        console.log("Fixed title:", self.title); // Use the save reference 
    }, 4000);
}

myApp.textRegular();
myApp.testArrow();
myApp.testRegularFixed();

// Regular function
/*const person = {
    name: "Faizan Habib",
    status: "Offline",
    goOnline: function() {
        setTimeout(() => {
           // ERROR: 'this' here refers in the Timeout/Global object, not 'user' 
           this.status = "Online";
           return `${this.name} is now ${this.status}.`
        }, 2000);
    }
}

person.goOnline();
*/
// Arrow function
const person = {
    user: "Faizan Habib",
    status: "Offline",
    goOnline: function() {
        setTimeout(() => {
           // ERROR: 'this' here refers in the Timeout/Global object, not 'user' 
           this.status = "Online";
           return `${this.name} is now ${this.status}.`
        }, 2000);
    }
}

person.goOnline();

// Like React Senerio
class Profile {
    constructor(name) {
        this.name = name;
    }

    handleClick = () => {
        console.log("CLicked by:", this.name);
    }
}

// Create the instance
const myProfile = new Profile("Faizan Habib");

// Call the method
myProfile.handleClick()

const detachedClick = myProfile.handleClick;

// Even though it's "detached" from the object...
detachedClick();

const person1 = { name: "Faizan Habib"};

function introduce(skill) {
    return `Hi, I am ${this.name} and specialize in ${skill}.`;
}

introduce.call(person1, "MERN");

const dev = {
    name: 'Faizan Habib',
    getRole: function() {
        console.log(this.name);
    }
}

/*const unboundGetRole = dev.getROle;
unboundGetRole(); */ // Error: this is lost

const boundGetRole = dev.getRole.bind(dev);
boundGetRole();