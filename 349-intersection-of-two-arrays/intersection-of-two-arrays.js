/**
 * @param {number[]} nums1
 * @param {number[]} nums2
 * @return {number[]}
 */
var intersection = function(nums1, nums2) {
    let s = new Set();
    let s1 = new Set(nums1);
    nums2.forEach(item => {
        if(s1.has(item)) s.add(item);
    })
    return [...s];
};