/**
 * @param {string[]} arr
 * @param {number} k
 * @return {string}
 */
var kthDistinct = function(arr, k) {
    let obj = {};
    arr.forEach(item => {
        obj[item] = (obj[item]||0)+1;
    });

    for(const key in obj) {
        if(obj[key] === 1) {
            k--;

            if(k==0) return key;
        }
    }
    return '';
};