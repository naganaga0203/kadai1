/**
 * Implement the solution in this function
 *
 * @param {number} n Output goes from 1 to n
 * @returns {(number|string)[]} An array containing all numbers and strings
 */
function fizzbuzz (n) {
    const num=[];
    for(let i=1;i<=n;i++){
        if(i%15===0){
            num.push("FizzBuzz");
        }
        else if(i%3===0){
            num.push("Fizz");
        }
        else if(i%5===0){
            num.push("Buzz");
        }
        else num.push(i);
    }
    return num;
}