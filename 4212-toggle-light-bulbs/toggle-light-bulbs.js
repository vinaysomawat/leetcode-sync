/**
 * @param {number[]} bulbs
 * @return {number[]}
 */
var toggleLightBulbs = function(bulbs) {
    let obj = {};
    bulbs.forEach(item => {
        obj[item] = (obj[item]||0)+1;
    });

    let arr = [];

    for(let key in obj) {
        if(obj[key]%2!=0) arr.push(Number(key));
    }

    console.log(arr);

    arr.sort((a,b) => a-b);

    return arr;
};