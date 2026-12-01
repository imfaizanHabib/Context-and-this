// Run this in Browser console
let role = "JavaScript Developer";
console.log(role);

// In Node.js, "Global" is our context
global.appName = "JavaScript Developer";

function showGlobal() {
    console.log(appName); // Accessing it directly
    console.log(global.appName); // Accessing it through global object
}
showGlobal();

// Method calling
const Developer = {
    name: 'Faizan Habib',
    greet: function(){
        // 'this' refers to the Developer object
        console.log(`Hi, i am ${this.name}`);
    }
}
Developer.greet()

const shoutName = Developer.greet();
// shoutName();

// Arrow functions (The Exception) - You've likely used arrow functions () => {} in your React components. 
const user = {
    name: "Faizan Habib",
    hobby: ['Coding', 'MERN'],
    showHobbies: function() {
        this.hobby.forEach((hobby) => {
            // Arrow function uses 'this from showHobbies'
            console.log(`${this.name} like ${this.hobby}.`);
        })
    }
}

user.showHobbies();

const myApp = {
    title: "Web Developer",
    textRegular: textRegular,
    testArrow: testArrow,
    testRegularFixed: testRegularFixed
}

function textRegular() {
    setTimeout(function() {
        console.log("---Regular Function Result---");
        console.log("Title is", this.title);
    }, 2000);
}

function testArrow() {
    setTimeout(() => {
        console.log("---Test Arrow Function---");
        console.log("Title is:", this.title);
    }, 3000);
}

function testRegularFixed() {
    const self = this;
    setTimeout(() => {
        console.log("Title is:", self.title);
    }, 4000);
}
myApp.textRegular();
myApp.testArrow();
myApp.testRegularFixed();

// Regular Function
const User = {
    name: 'Faizan Habib',
    status: "Offline",
    goOnline: function() {
        setTimeout(() => {
            // Error: 'this refers in the Timeout/global object not in User'
            this.status = "Online";
            return `${this.name} is now${this.status}.`
        }, 3000);
    }
}
User.goOnline();

// In React scenario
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
myProfile.handleClick();

const detachedCLick = myProfile.handleClick;

// Even though it's "detached" from the object...
detachedCLick();

const person1 = {name: 'Faizan Habib'};

function introduce(skill) {
    console.log(`Hi, I am ${this.name} and specialize in ${skill}.`);
}
introduce.call(person1, "MERN");

const dev = {
    name: 'Faizan Habib',
    getRole: function() {
        console.log(this.name);
    }
}
const boundGetRole = dev.getRole.bind(dev);
boundGetRole();