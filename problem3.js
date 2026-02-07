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



