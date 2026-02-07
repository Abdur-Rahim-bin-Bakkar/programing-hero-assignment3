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


