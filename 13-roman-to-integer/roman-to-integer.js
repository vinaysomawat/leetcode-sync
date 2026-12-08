/**
 * @param {string} s
 * @return {number}
 */
var romanToInt = function(s) {
    let obj = {I:1, V:5, X:10, L:50, C:100, D:500, M:1000};
    let sum=0;
    for(let i=0;i<s.length;i++) {
        let curr = obj[s[i]];
        let next = obj[s[i+1]] ?? 0;

        sum += curr < next ? -curr : curr;
        
    }
    return sum;
};