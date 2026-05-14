/**
 * Implement the solution in this function
 *
 * @param {number} n Examine this number
 * @returns {boolean} True if n is prime and false otherwise
 */
function isPrime (n) {
    let i = 1;
    if(n<=1){
        return false;
    }
    if(n===2||n===3){
        return true;
    }
    if(n%6===1||n%6===5){
    for(let a=5;a*a < n; a++){
        if(n%a===0){
            return false;
        }
    }
    return true;
    }
    else{
        return false;
    }
}