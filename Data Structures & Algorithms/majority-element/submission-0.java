class Solution {
    public int majorityElement(int[] nums) {
        Map<Integer, Integer> map = new HashMap<>();

        int arrLength = nums.length;
        int biggest = nums[0];

        for (int i = 0; i < arrLength; i++) {
            if(map.containsKey(nums[i])) {
                map.put(nums[i], map.get(nums[i])+1);
            } else {
                map.put(nums[i], 1);
            }

            if (map.get(nums[i]) > arrLength)
                return nums[i];

            if (map.get(nums[i]) > map.get(biggest)) 
                biggest = nums[i];
        }

        return biggest;
    }
}