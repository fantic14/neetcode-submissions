#include <unordered_map>
#include <string>

using namespace std;

class Solution {
public:
    bool isAnagram(string s, string t) {
        unordered_map<char, int> mapa;

        int len = s.length();
        if (len != t.length()) return false;

        for (int i = 0; i < len; i++) {
            mapa[s[i]] += 1;
        }

        for (int i = 0; i < len; i++){
            mapa[t[i]] -= 1;
            if (mapa[t[i]] < 0) return false;
        }

        return true;
    }
};
