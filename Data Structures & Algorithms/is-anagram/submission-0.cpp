#include <unordered_map>
#include <string>

using namespace std;

class Solution {
public:
    bool isAnagram(string s, string t) {
        unordered_map<char, int> mapaS;
        unordered_map<char, int> mapaT;

        int len = s.length();
        if (len != t.length()) return false;

        for (int i = 0; i < len; i++) {
            mapaS[s[i]] += 1;
            mapaT[t[i]] += 1;
        }

        for (auto const& [key, val] : mapaS) {
            if (mapaT[key] != val) return false;
            mapaT.erase(key);
        }

        if (mapaT.size() > 0) return false;

        return true;
    }
};
