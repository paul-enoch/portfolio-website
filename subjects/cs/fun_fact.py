def factorial(n):
    f=1
    for i in range(1,n+1):
        f=f*i
    return f

#_main_
num=int(input("Enter a number: "))
print("The factorial of", num, "is", factorial(num))
    
