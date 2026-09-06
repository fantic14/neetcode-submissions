class Solution {
    public int removeElement(int[] nums, int val) {

        int newLength = nums.length;
        int pushbackCount = 0;

        for (int i = 0; i < nums.length; i++) {
            if (nums[i] == val) {
                pushbackCount++;
                newLength--;
            } else {
                nums[i-pushbackCount] = nums[i];
            }
        }
        return newLength;
    }
}