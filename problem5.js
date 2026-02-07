function  analyzeText(str) {
    if(typeof str !== 'string' || str === ' ' || str === ''){
        return 'Invalid'
    }

    let strLength = str.length;
    let haveSpace = 0;
    for (let s of str){
        if(s === ' '){
            haveSpace ++
        }
    }
    let token = strLength - haveSpace;

    let count = 0;
    let longwords = ''
    for(let s of str.split(' ')){
        if(s.length > count){
            count = s.length;
            longwords = s;
        }
    }

    return {longwords,token}
}

