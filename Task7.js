function debounce(func,delay){
    let timeoutId;
    return function(...args){
        //clear and existing timer
        if(timeoutId){
            clearTimeout(timeoutId);
        }
        //start a new timer
        timeoutId=setTimeout(()=>{
            func.apply(this,args);
        },delay);
    
    }
}