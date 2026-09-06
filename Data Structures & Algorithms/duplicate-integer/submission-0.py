class Solution:
    def hasDuplicate(self, nums: List[int]) -> bool:
        nums.sort()
        numsLenght = len(nums)
        for i in range(numsLenght):
            if i == numsLenght-1:
                return False
            if nums[i] == nums[i+1]:
                return True
        return False