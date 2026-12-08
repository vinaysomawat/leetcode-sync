/**
 * @param {number[]} nums
 * @return {number}
 */
var findGCD = function(nums) {

    function gcd(a, b) {
        while(b!=0) {
            [a,b] = [b, a%b];
        }
        return a;
    }
    let mn = Math.min(...nums);
    let mx = Math.max(...nums);


    return gcd(mn, mx);

};

