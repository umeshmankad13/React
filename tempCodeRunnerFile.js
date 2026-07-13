var state = [1, 2, 3, 4];
var kon=state.map(elem=> elem<5 ? elem * 2 : elem + 2); // This will return a new array with elements modified based on the condition
console.log(kon); // Output: [2, 4, 6, 8] (elements less than 5 are multiplied by 2)