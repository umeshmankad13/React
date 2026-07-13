// let arr=[1,2,3,4,5,6,7,8,9,10];
// let arr2=arr.map((item,index)=>item+index);
// console.log(arr2); // Output: [1, 3, 5, 7, 9, 11, 13, 15, 17, 19]
// what is this code doing?
// The code creates an array `arr` with numbers from 1 to 10, then uses the `map` function to create a new array `arr2`
// where each element is the sum of the original element and its index.

// immutable 
// The original array `arr` remains unchanged, demonstrating immutability in functional programming.
// The `map` function applies the provided function to each element of the array, returning a new array.
var arr=[1,2,3]
var arr2=arr
arr.pop();
console.log(arr2); // Output: [1, 2]
console.log(arr);
// var state =[1,23,3,4]
// state.pop() is not allow in react , we cant change current value of state 

var state = [1, 2, 3, 4];
var chacha =[...state] // This creates a shallow copy of the state array
chacha.pop(); // This creates a new array with the last element removed
console.log(state);
console.log(chacha);



var state2 ={name:"chacha",age:23};
copy={...state2} // This creates a shallow copy of the state2 object
copy.age=24; // This modifies the age property of the copied object
console.log(state2); // Output: {name: "chacha", age: 23}
console.log(copy); // Output: {name: "chacha", age: 24}


//  de structuring in js 
var person = {
    name: "John",
    age: 30,
    city: "New York"
};

var {email}= person; // This will be undefined since email does not exist in person object
console.log(city); // Output: undefined


var arr=[12,function(){},122];

const [chaCha,halu] = arr; // This will assign the function to chaCha variable

//  in react hm componnet banate h like navbar , side bar , cart , landing etc bad me 
// sab ko merge krte h 
// merge krne ke liye import and export krte h 
//   compoment ko main me import krdo or  or navbar me export krdo 

//  import {Navbar} from "./Navbar";
//  import {Sidebar} from "./Sidebar";
//  export default 
// export cart ()

// export navbar ()

// const abcd=() =>{

// }
// abcd(); // This will call the abcd function




const abcd=() =>12
console.log(abcd()+1); // Output: 13


// object return in js
const abcd2 = () => {
    return {
        name: "John",
        age: 30
    };
};

