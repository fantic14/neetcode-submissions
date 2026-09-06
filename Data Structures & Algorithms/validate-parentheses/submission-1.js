class Solution {
    /**
     * @param {string} s
     * @return {boolean}
     */
    isValid(s) {
        const stack = [];

        for (let i = 0; i < s.length; i++) {
            if (['[', '{', '('].includes(s.at(i))) {
                stack.push(s.at(i));
                continue;
            } 
            if (s.at(i) === ']') {
                if (stack.pop() != '[') {
                    return false;
                }
            } else if (s.at(i) === '}') {
                if (stack.pop() != '{') {
                    return false;
                }
            } else if (s.at(i) === ')') {
                if (stack.pop() != '(') {
                    return false;
                }
            }
        }

        if (stack.length > 0) return false;

        return true;

    }
}
