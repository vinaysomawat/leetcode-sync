/**
 * @param {string} s
 * @return {string}
 */
var replaceDigits = function(s) {
    let ans = s[0];
    for(let i=1;i<s.length;i++) {
        if(i%2!=0) {
            ans += String.fromCharCode(s[i-1].charCodeAt(0)+Number(s[i]));
        } else {
            ans +=s[i];
        }
    }
    return ans;
};