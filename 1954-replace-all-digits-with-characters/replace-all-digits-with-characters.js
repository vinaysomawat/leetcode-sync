/**
 * @param {string} s
 * @return {string}
 */
var replaceDigits = function(s) {
    let ans = '';
    for(let i=0;i<s.length;i++) {
        let charCode =s[i].charCodeAt(0);
        if(charCode<97) {
            ans += String.fromCharCode(s[i-1].charCodeAt(0)+Number(s[i]));
        } else {
            ans +=s[i];
        }
    }
    return ans;
};