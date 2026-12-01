// Run this in browser console
let role = 'JavaScript Developer';
console.log(role);

// In Node.js 'Global' is our context
global.appName = 'JavaScript Developer';

function showGlobal() {
    console.log(appName); // Accesssing it directly
    console.log(global.appName); // Accesssing it through global object
}
showGlobal();

// Method Calling
const Developer = {
    name: 'Faizan Habib',
    greet(){
        // 'This' refers to the Developer object
        console.log(`Hi, I am ${this.name}`);
    }
}
Developer.greet();

const developer = {
    name: 'Faizan Habib',
    greet: function(name){
        // 'This' refers to the Developer object
        console.log(`Hi, I am ${this.name}`);
    }
}
developer.greet();

const shoutName = developer.greet();

// Arrow functions (The Exception) - You've likely used arrow functions () => {} in your React components. 
const user = {
    name: "Faizan Habib",
    hobby: ['Coding', ' MERN'],
    showHobbies: function() {
        this.hobby.forEach((hobby) => {
            // Arrow function uses 'this from showHobbies'
            console.log(`${this.name} likes ${this.hobby}.`);
        })
    }
}

user.showHobbies();

const myApp = {
    title: "Web Development",
    textRegular: textRegular,
    testArrow: testArrow,
    testRegularFixed: testRegularFixed
}

function textRegular() {
    setTimeout(() => {
        console.log("---Regular Function Result---");
        console.log("Title is: ", this.title);
    }, 2000);
}

function testArrow() {
    setTimeout(() => {
        console.log("---Test Arrow Function---");
        console.log("Title is: ", this.title);
    }, 3000);
}

function testRegularFixed() {
    let self = this;
    setTimeout(() => {
        console.log("Title is: ", this.title);
    }, 4000);
}

myApp.textRegular();
myApp.testArrow();
myApp.testRegularFixed();

// Regular Function
const person = {
    name: 'Faizan Habib',
    stack: 'MERN',
    status: "Offline",
    goOnline: function() {
        setTimeout(() => {
            // Error: 'this refers in the Timeout/global object not in User'
            this.status = 'Online';
            return `${this.name} is now ${this.status}.`
        }, 2000);
    }
}
person.goOnline()

// React Senario
class Profile {
    constructor(name) {
        this.name = name
    }
    handleClick = () => {
        console.log("CLicked by:", this.name);
    }
}

const myProfile = new Profile("Faizan Habib");
// Call the method
myProfile.handleClick()

const detachedClick = myProfile.handleClick;

// Even though it's "detached" from the object...
detachedClick();

const person1 = {
    name: "Faizan Habib",
}

function introduce(skill) {
    console.log(`Hi, i am ${this.name} and i am specialize in ${skill}.`);
}
introduce.call(person1, "MERN");

const Dev = {
    name: "Faizan Habib",
    getRole: function() {
        console.log(this.name);
    }
}
const boundGetRole = Dev.getRole.bind(Dev);
boundGetRole();