function countCharacters(str){
    const obj = {};
    for(let i=0; i<str.length; i++){
        if(!obj[str[i]]){
            obj[str[i]] = 0;
        }
        obj[str[i]]++;
    }
    return obj;
}
console.log(countCharacters("Hey there you!"))