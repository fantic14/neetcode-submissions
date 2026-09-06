class Solution {
    /**
     * @param {number[]} nums
     * @return {number[]}
     */
    getConcatenation(nums) {
        const ans = new Array(nums.length*2);
        for (let k = 0; k < nums.length + 1; k += nums.length) {
            nums.forEach((e, i) => ans[i + k] = e);
        }

        return ans;
    }
}
