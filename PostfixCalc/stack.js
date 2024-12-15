export class Stack
{
    constructor()
    {
        this.container = []
    }
    getValues()
    {
        var secondVal = this.container.pop()
        var firstVal = this.container.pop()
        return [Number(firstVal),Number(secondVal)]
    }
    add()
    {
        var vals = this.getValues()
        this.container.push(vals[0]+vals[1])
    }
    subtract()
    {
        var vals = this.getValues()
        this.container.push(vals[0]-vals[1])
    }
    mult()
    {
        var vals = this.getValues()
        this.container.push(vals[0]*vals[1])
    }
    divide()
    {
        var vals = this.getValues()
        this.container.push(vals[0]/vals[1])
    }
    append(val)
    {
        this.container.push(val)
    }
    print()
    {
        console.log(this.container)
    }
}

var cmd = "100 200 + 2 / 5 * 7 +"
cmd = cmd.split(" ")

export function stackOperation(cmd)
{
    stack = new Stack
    for(let i = 0;i<cmd.length;i++)
    {
        if ("+-*/=".includes(cmd[i]))
        {
            switch(cmd[i])
            {
                case "+":
                    stack.add()
                    break
                case "*":
                    stack.mult()
                    break
                case "/":
                    stack.divide()
                    break
                case "-":
                    stack.subtract()
                    break
            }
        }
        else
        {
            stack.append(cmd[i])
        }
        stack.print()
    }
    return stack[0]
}

export default
{
    Stack,
    stackOperation
}