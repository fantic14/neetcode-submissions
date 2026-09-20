impl Solution {
    pub fn search(nums: Vec<i32>, target: i32) -> i32 {
        let mut min = 0;
        let mut max = nums.len();
        let mut idx;

        while min < max {
            idx = (min+max)/2;

            if nums[idx] == target {
                return idx.try_into().unwrap();
            }

            if nums[idx] > target {
                if max == idx {
                    return -1;
                }
                max = idx;
            } else {
                if min == idx {
                    return -1;
                }
                min = idx;
            }
        }

        return -1;
    }
}
