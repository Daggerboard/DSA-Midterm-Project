const prompt = require("prompt-sync")()

class Node
{
    constructor(key,value)
    {
        this.key = key
        this.value = value
        this.left = null
        this.right = null
    }
}

function setupTree(tree)
{
    queue = [tree]
    index = 1
    while (index < 26)
    {
        // console.log(String.fromCharCode(index+65))
        node = queue.shift()
        //console.log(node)
        node.left = new Node(String.fromCharCode(index+65),0)
        index += 1
        if (index==26)
        {
            break
        }
        node.right = new Node(String.fromCharCode(index+65),0)
        index += 1
        queue.push(node.left)
        queue.push(node.right)
    }
}

function preorderTravesal(node)
{
    if(node == null)
    {
        return
    }

    preorderTravesal(node.left)
    preorderTravesal(node.right)
}

function assignValue(node,key,value)
{
    if(node == null)
    {
        return
    }
    if(node.key == key)
    {
        node.value = value
        return
    }
    assignValue(node.left,key,value)
    assignValue(node.right,key,value)
}

function getValue(node,key)
{
    var res = undefined
    if(node == null)
    {
        return
    }
    if(node.key == key)
    {
        return node.value
    }
    res = getValue(node.left,key)
    if(res)
    {
        return res
    }
    res = getValue(node.right,key)
    return res
}

tree = new Node("A",0)
setupTree(tree)

while(1)
{
    var expression = prompt("Enter expression").split(" ")
    var first = expression[0].toUpperCase()
    var second = expression[1].toUpperCase()
    switch(expression[2])
    {
        case("="):
            if(isNaN(expression[1]))
            {
                //if the expression is a variable assignment using another variable
                value = getValue(tree,second)
                assignValue(tree,first,value)
            }
            else
            {
                //if the expression is a variable assignment with an int
                assignValue(tree,first,Number(second))
            }
            break
        case("+"):
            firstValue = getValue(tree,first)
            secondValue = getValue(tree,second)
            console.log(first,firstValue,second,secondValue,firstValue+secondValue)
            console.log(firstValue+secondValue)
            break
        case("-"):
            firstValue = getValue(tree,first)
            secondValue = getValue(tree,second)
            console.log(firstValue-secondValue)
            break
        case("*"):
            firstValue = getValue(tree,first)
            secondValue = getValue(tree,second)
            console.log(firstValue*secondValue)
            break
        case("/"):
            firstValue = getValue(tree,first)
            secondValue = getValue(tree,second)
            console.log(firstValue/secondValue)
            break
        default:
            console.log("Invalid expression")
            break
    }
}