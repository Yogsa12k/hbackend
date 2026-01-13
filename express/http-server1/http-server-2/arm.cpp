#include <iostream>
using namespace std;
int main()
{

    int rem;
    int mul = 1;
    int cnt = 3;
    int sum = 0;
    for (int i = 100; i < 1000; i++)
    {
        int cpy = i;
        while (i > 0)
        {
            rem = i % 10;
            while(cnt > 0)
            {
                mul *= rem;
                cnt--;
            }
            sum += mul;
            mul = 1;
            i = i / 10;
        }
        if(sum == cpy) cout << sum << endl;
    }
}