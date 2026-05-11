function CapitalizeFirstLetters(str){
return str.split(" ").map(str =>str[0].toUpperCase()+ str.slice(1)).join(" ");
}
console.log(CapitalizeFirstLetters("the great controversy ellen g white"));