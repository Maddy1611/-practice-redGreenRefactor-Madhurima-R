

/* GREEN PHASE
function countvowels(str){
    let count = 0;
    const vowels = 'aeiouAEIOU';
    for (let char of str){
        if (vowels.includes(char)){
            count++;
        }
    }
    return count;
}*/

//REFACTOR PHASE
function countvowels(str){
    let count = 0;
    const vowels = 'aeiou'
    for(let i=0; i<str.length; i++){
      if(vowels.includes(str[i].toLowerCase())){
        
count++
    }
    }
    return count;
}

module.exports = countvowels;