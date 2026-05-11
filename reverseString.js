// This function takes a string as input and returns the reversed version of that string.
const reverseString = (s) => {
    let newString = '';
    for (let i = s.length - 1; i >= 0; i--) {
        newString += s[i];
    }
    return newString;
};
console.log(reverseString('hello Isaac!'));
//Another way to reverse a string is by using the built-in methods of JavaScript.
//  We can convert the string into an array, reverse the array, and then join it back into a string. Here's how you can do it:    
const str = 'hello there!';
const reverseStr =(str)=>
    [...str].reverse().join("");

console.log(reverseStr(str));

// Alternatively, you can also use the split method to convert the string into an array,
//  reverse it, and then join it back together:    
function reverseString2(s){
    return s.split("").reverse().join("");
}
console.log(reverseString2('hell yah!'));