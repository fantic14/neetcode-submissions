class Solution {

    private boolean isCharValid(char c) {
        return c >= 'a' && c <= 'z' || c >= 'A' && c <= 'Z' || c >= '0' && c <= '9';
    }


    public boolean isPalindrome(String s) {
        int back = s.length()-1;

        for (int i = 0; i < back; i++) {
            if(!isCharValid(s.charAt(i))) 
                continue;

            if(!isCharValid(s.charAt(back))){
                back--;
                i--;
                continue;
            }
            if (Character.toLowerCase(s.charAt(i)) != Character.toLowerCase(s.charAt(back))) {
                return false;
            }
            back--;
        }

        return true;
    }

    
}
