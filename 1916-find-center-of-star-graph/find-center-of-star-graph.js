/**
 * @param {number[][]} edges
 * @return {number}
 */
var findCenter = function(edges) {
    let obj = {};
    edges.forEach(item => {
        const [a,b] = item;
        obj[a] = (obj[a]||0)+1;
        obj[b] = (obj[b]||0)+1;
    });
    for(let key in obj) {
        if(edges.length === obj[key]) return Number(key);
    }
};