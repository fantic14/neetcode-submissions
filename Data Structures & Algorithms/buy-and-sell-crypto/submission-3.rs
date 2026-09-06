impl Solution {
    pub fn max_profit(prices: Vec<i32>) -> i32 {
        let mut sm = 101;
        let mut big = -1;
        let mut curr = 0;

        for price in prices {
            if price < sm {
                sm = price;
                big = price;
            }
            if price > big {
                big = price;
            }

            if big-sm > curr {
                curr = big-sm;
            }
        }

        return curr;
    }
}


/** 10 1 5 6 7 1
*   10 10 
*
*/