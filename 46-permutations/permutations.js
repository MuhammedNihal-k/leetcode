/**
 * @param {number[]} nums
 * @return {number[][]}
 */
var permute = function(nums) {
    const result = [];

    function backtrack(path, remaining) {
        if (remaining.length === 0) {
            result.push([...path]);
            return;
        }

        for (let i = 0; i < remaining.length; i++) {
            path.push(remaining[i]);

            backtrack(path, [
                ...remaining.slice(0, i),
                ...remaining.slice(i + 1)
            ]);

            path.pop();
        }
    }

    backtrack([], nums);
    return result;
};