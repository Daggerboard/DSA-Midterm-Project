const prompt = require("prompt-sync")()

arr = "0".repeat(26).split("")

while (1)
{
    var expression = prompt("Enter expression").split(" ")
    switch(expression[2])
    {
        case("="):
            arr[expression[0].charCodeAt()-65] = Number(expression[1])
            break
        case("+"):
            var first = arr[expression[0].charCodeAt()-65]
            var second = arr[expression[1].charCodeAt()-65]
            console.log(first+second)
            break
        case("-"):
            var first = arr[expression[0].charCodeAt()-65]
            var second = arr[expression[1].charCodeAt()-65]
            console.log(first+second)
            break
        case("*"):
            var first = arr[expression[0].charCodeAt()-65]
            var second = arr[expression[1].charCodeAt()-65]
            console.log(first+second)
            break
        case("/"):
            var first = arr[expression[0].charCodeAt()-65]
            var second = arr[expression[1].charCodeAt()-65]
            console.log(first+second)
            break
    }
    
    console.log(arr)
}