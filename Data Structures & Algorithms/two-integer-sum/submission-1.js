class Solution {
    /**
     * @param {number[]} nums
     * @param {number} target
     * @return {number[]}
     */
    twoSum(nums, target) {
        const map = new Map();
        map.set(nums[0], 0);

        for (let i = 1; i < nums.length; i++) {
            
            const idx = map.get(target-nums[i]);
            if (idx != undefined) return [idx, i];
            
            map.set(nums[i], i);
        }

        return [];
    }
}
