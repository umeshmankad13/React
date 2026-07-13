// Map -- and filter dono hi array par chlte h dono ka kam h kuch operation perform krna our return kran 
// map -- har elemennt par kuch karo or naye areay me return karo 
//  demo 

arr = [1, 2, 3];
ans=arr.map(function(ele) {
    return ele * 2; // This will return a new array with each element multiplied by 2
}); 
//  // Output: [1, 2, 3] (original array remains unchanged)

console.log(ans); // Output: [2, 4, 6]

// / using turney operator 
var state = [1, 2, 3, 4];
var kon=state.map(elem=> elem<5 ? elem * 2 : elem + 2); // This will return a new array with elements modified based on the condition
console.log(kon); // Output: [2, 4, 6, 8] (elements less than 5 are multiplied by 2)

// filter -- har element par kuch karo or naye areay me return karo
//  map and filter me diffference ye h ki map me har element par kuch operation perform krte h or naye areay me return krte h
//  filter me har element par kuch operation perform krte h or naye areay me return krte h jisme condition true ho
//  demo    
var arr = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];
var arr2 = arr.filter(function(item) {
    return item % 2 === 0; // This will return a new array with only even numbers
});
console.log(arr2); // Output: [2, 4, 6, 8, 10]  
//  // Output: [1, 3, 5, 7, 9] (odd numbers are filtered out)
//  filter orignal aaray ka size km deta h jbki map orignal aaray ka size same rakhta h