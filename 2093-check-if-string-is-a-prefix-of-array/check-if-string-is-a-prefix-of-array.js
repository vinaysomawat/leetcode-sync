/**
 * @param {string} s
 * @param {string[]} words
 * @return {boolean}
 */
var isPrefixString = function(s, words) {
    let i=0;
    let ans = '';
    while(i<=words.length) {
        if(s==ans) return true;

        ans+=words[i];
        i++;
    }

    return false;
};