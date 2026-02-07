//Problem-01: New Price for Eid Sale
function newPrice(currentPrice, discount) {
    if (typeof currentPrice !== 'number' || typeof discount !== 'number' || discount < 0 || discount > 100) {
        return 'Invalid'
    }
    let discountValue = (currentPrice * discount) / 100;
    let finalPrice = currentPrice - discountValue;
    return finalPrice.toFixed(3);
}


//Problem-02: OTP Validation for Zapshift
function validOtp(otp) {
    if(typeof otp !== 'string'){
        return 'Invalid'
    }

    if(otp.length === 8 && otp.startsWith('ph-')){
        return true;
    }
    else{
        return false;
    }
}




//Problem-03: BCS Final Score Calculator
function finalScore (omr) {
    if(typeof omr !== 'object' || Array.isArray(omr)){
        return 'Invalid'
    }

    let totalQuestion = 0;  
    for(let i in omr){
        totalQuestion += omr[i]
    }
    
    if(totalQuestion !== 100){
        return 'Invalid'
    }
    else{
        let rightAnser = omr['right'];
        let wrongAnser = omr['wrong'];
        let result =(rightAnser*1) - (wrongAnser*0.5);
        let finalMark = Math.round(result)
        return finalMark;
        
    }
}

//Problem-04: Upcoming Gono Vote
function gonoVote(array) {
    if(!Array.isArray(array)){
        return 'Invalid'
    }
    let haVote = [];
    let naVote = [];
    for(let vote of array){
        if(vote === "ha"){
            haVote.push(vote)
        }
        else{
            naVote.push(vote)
        }
    }
    if(haVote.length > naVote.length){
        return true;
    }
    else if(haVote.length === naVote.length){
        return 'equal'
    }
    else{
        return false
    }
}


//Problem-05: Text Analyzer for an AI Company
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




