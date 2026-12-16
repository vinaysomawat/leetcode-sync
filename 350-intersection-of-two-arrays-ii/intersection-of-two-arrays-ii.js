/**
 * @param {number[]} nums1
 * @param {number[]} nums2
 * @return {number[]}
 */
var intersect = function(nums1, nums2) {
    let arr = [];
    let obj = {};
    nums2.forEach(item => {
        obj[item] = (obj[item] || 0) + 1;
    })
    nums1.forEach(item => {
        if(obj[item]) {
            arr.push(item);
            obj[item] -= 1;
        }
    })

    return arr;
};