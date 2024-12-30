class Stack
{
    constructor()
    {
        //create an array container
        this.container = []
    }
    getValues()
    {
        //remove the top 2 values from the stack
        var secondVal = this.remove()
        var firstVal = this.remove()
        //return both values as an array
        return [Number(firstVal),Number(secondVal)]
    }
    add()
    {
        //remove the top 2 values from the stack
        var vals = this.getValues()
        //push the result into the container
        this.container.push(vals[0]+vals[1])
    }
    subtract()
    {
        //remove the top 2 values from the stack
        var vals = this.getValues()
        //push the result into the container
        this.container.push(vals[0]-vals[1])
    }
    mult()
    {
        //remove the top 2 values from the stack
        var vals = this.getValues()
        //push the result into the container
        this.container.push(vals[0]*vals[1])
    }
    divide()
    {
        //remove the top 2 values from the stack
        var vals = this.getValues()

        //check the divisor is 0
        if(vals[1] == 0)
        {
            console.log("Cannot divide by 0")
            return false
        }
        //push the result into the container
        this.container.push(vals[0]/vals[1])
    }
    log()
    {
        //remove the top 2 values from the stack
        var val = this.getValues()
        this.container.push(Math.log(val[0])/Math.log(val[1]))
    }
    ln()
    {
        //remove the top value from the stack
        var val = this.remove()
        this.container.push(Math.log(val))
    }
    square()
    {
        //remove the top value from the stack
        var val = this.remove()
        this.container.push(Math.pow(val,2))
    }
    power()
    {
        //remove the top 2 values from the stack
        var val = this.getValues()
        this.container.push(Math.pow(val[0],val[1]))
    }
    sqrt()
    {
        //remove the top value from the stack
        var val = this.remove()
        this.container.push(Math.sqrt(val))
    }
    factorial()
    {
        //remove the top value from the stack
        var val = this.remove()

        //check if the val is lesser than 0 
        if(val < 0)
        {
            console.log("Invalid Factorial expression")
            return false
        }

        var ans = 1
        for(let i = 0;i < val;i++)
        {
            ans *= i+1
        }
        this.container.push(ans)
    }
    abs()
    {
        //remove the top value from the stack
        var val = this.remove()
        this.container.push(Math.abs(val))
    }
    append(val)
    {
        //add value to the stack
        this.container.push(Number(val))
    }
    remove()
    {
        //remove the top value
        return this.container.pop()
    }
    print()
    {
        console.log(this.container)
    }
}

var cmd = "-5 !"
cmd = cmd.split(" ")
let valid = true

let stack = new Stack()
for(let i = 0;i<cmd.length;i++)
{
    //check if any of the operations are inside the cmd
    if ("+-*/=loglnsquarepowsqrt!abs".includes(cmd[i]))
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
                if(!stack.divide())
                {
                    valid = false
                }
                break
            case "-":
                stack.subtract()
                break
            case "log":
                stack.log()
                break
            case "ln":
                stack.ln()
                break
            case "square":
                stack.square()
                break
            case "pow":
                stack.power()
                break
            case "sqrt":
                stack.sqrt()
                break
            case "!":
                if(stack.factorial())
                {
                    valid = false
                }
                break
        }
    }
    else
    {
        stack.append(cmd[i])
    }
    if(!valid)
    {
        console.log("Invalid expression")
        break
    }
    stack.print()
}
console.log(stack.remove())