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

bst = new Node(String.fromCharCode(0+((26-0)/2)-1+65),0)

function setupBST(node,low,high)
{
    if(low <= high)
    {
        console.log(node.key,low,node.key.charCodeAt()-65,high)
        var midLeft = low + Math.floor((node.key.charCodeAt()-65-low)/2)
        var midRight = node.key.charCodeAt()-65+1 + Math.floor((high-(node.key.charCodeAt()+1-65))/2)
        
        if(low<=node.key.charCodeAt()-1-65)
        {
            node.left = new Node(String.fromCharCode(midLeft+65),0)
            setupBST(node.left,low,node.key.charCodeAt()-1-65)
        }
        if(node.key.charCodeAt()+1-65<=high)
        {
            node.right = new Node(String.fromCharCode(midRight+65),0)
            setupBST(node.right,node.key.charCodeAt()-65+1,high)
        }
    }
}
function preorderTravesal(node)
{
    if(node == null)
    {
        return
    }
    console.log(node.key,node.value)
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
    if(node.key.charCodeAt()-65 > key.charCodeAt()-65)
    {
        assignValue(node.left,key,value)
    }
    else
    {
        assignValue(node.right,key,value)
    }
    
}

function getValue(node,key)
{
    if(node == null)
    {
        return
    }
    if(node.key == key)
    {
        return node.value
    }
    if(node.key.charCodeAt()-65 > key.charCodeAt()-65)
    {
        return getValue(node.left,key)
    }
    else
    {
        return getValue(node.right,key)
    }
}

setupBST(bst,0,25)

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
                value = getValue(bst,second)
                assignValue(bst,first,value)
            }
            else
            {
                //if the expression is a variable assignment with an int
                assignValue(bst,first,Number(second))
            }
            break
        case("+"):
            firstValue = getValue(bst,first)
            secondValue = getValue(bst,second)
            console.log(first,firstValue,second,secondValue,firstValue+secondValue)
            console.log(firstValue+secondValue)
            break
        case("-"):
            firstValue = getValue(bst,first)
            secondValue = getValue(bst,second)
            console.log(firstValue-secondValue)
            break
        case("*"):
            firstValue = getValue(bst,first)
            secondValue = getValue(bst,second)
            console.log(firstValue*secondValue)
            break
        case("/"):
            firstValue = getValue(bst,first)
            secondValue = getValue(bst,second)
            console.log(firstValue/secondValue)
            break
        default:
            console.log("Invalid expression")
            break
    }
}