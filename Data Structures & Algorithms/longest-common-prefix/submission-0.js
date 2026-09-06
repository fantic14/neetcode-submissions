class Solution {
    /**
     * @param {string[]} strs
     * @return {string}
     */
    longestCommonPrefix(strs) {
        let ans = strs[0];
        for (let i = 1; i < strs.length; i++) {
            if (strs[i].length < ans) {
                ans = strs[i];
                continue;
            }
            if (ans[0] != strs[i][0]) return "";
            let start = 0, end = ans.length-1;
            while(start+1 < end) {
                const mid = Math.trunc((start+end)/2);
                if (ans[mid] == strs[i][mid]) start = mid;
                else end = mid;
            }
            if (ans[end] == strs[i][end]) ans = ans.slice(0,end+1);
            else if (ans[start] == strs[i][start]) ans = ans.slice(0,start+1);
            else ans = ans.slice(0,start);
        }
        return ans;
    }
}
