const prompt = require("prompt-sync")()

arr = "0".repeat(26).split("")

while (1)
{
    var expression = prompt("Enter expression").split(" ")
    var first = arr[expression[0].toUpperCase().charCodeAt()-65]
    var second = arr[expression[1].toUpperCase().charCodeAt()-65]
    switch(expression[2])
    {
        case("="):
            if(isNaN(expression[1]))
            {
                arr[(expression[0].toUpperCase().charCodeAt()-65)] = second
            }
            else
            {
                console.log(expression[0].toUpperCase().charCodeAt()-65)
                arr[(expression[0].toUpperCase().charCodeAt()-65)] = Number(expression[1])
            }
            break
        case("+"):
            console.log(first+second)
            break
        case("-"):
            console.log(first-second)
            break
        case("*"):
            console.log(first*second)
            break
        case("/"):
            console.log(first/second)
            break
        default:
            console.log("Invalid expression")
            break
    }
    
    console.log(arr)
}