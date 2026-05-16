def armstrong(n):
    s = 0
    t = n
    while t > 0:
        d = t % 10
        s += d ** 3
        t //= 10
    return s == n

n = int(input("Enter a 3-digit number: "))
if n >= 100 and n <= 999:
    if armstrong(n):
        print(n, "is an Armstrong number")
    else:
        print(n, "is not an Armstrong number")
else:
    print("Enter a valid 3-digit number")
