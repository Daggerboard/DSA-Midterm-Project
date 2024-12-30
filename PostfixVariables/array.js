//create an array filled with 26 0s
arr = "0".repeat(26).split("")

//list of expressions that functions as cmds
expressions = ["a 3 =","z 5 =","a z +"]

for(let index = 0;index<expressions.length;index++)
{
    //tokenize the expression
    let expression = expressions[index].split(" ")
    
    //obtain the 2 values at the index for any operations
    var first = arr[expression[0].toUpperCase().charCodeAt()-65]
    var second = arr[expression[1].toUpperCase().charCodeAt()-65]

    switch(expression[2])
    {
        case("="):
            //if the 2nd token is not a number
            if(isNaN(expression[1]))
            {
                //set the first token val to the 2nd token val from the arr
                arr[(expression[0].toUpperCase().charCodeAt()-65)] = second
            }
            else
            {
                //set the first token val to the value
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

}

