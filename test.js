// class Stack
// {
//     constructor()
//     {
//         this.
//     }
// }

var cmd = [9,3,4,5,"+","*","/"]
var stack = []

while(1)
{
    for(let i = 0;i<cmd.length;i++)
    {
        if ("+-*/=".includes(cmd[i]))
        {
            var res = 0
            switch(cmd[i])
            {
                case "+":
                    res = stack.pop() + stack.pop()
                    break
                case "*":
                    res = stack.pop() * stack.pop()
                    break
                case "-":
                    res = stack.pop() - stack.pop()
                    break
                case "/":
                    res = stack.pop() - stack.pop()
                    break
                case "=":
                    stack.pop()
                    stack.pop()
                    break
            }
            stack.push(res)
        }
        else
        {
            stack.push(cmd[i])
        }
        console.log(stack)
    }
    console.log(stack)
    break
}