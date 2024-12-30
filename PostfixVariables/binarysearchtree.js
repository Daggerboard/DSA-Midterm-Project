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

//formula used to calculate mid positions is low + (right-low)/2
//below case would then be 0 + (26-0)/2 with 65 being the ascii offset to set A = 0 from A = 65
//init a bst node with the middle alphabet between A - Z
bst = new Node(String.fromCharCode(0+((26-0)/2)-1+65),0)

function setupBST(node,low,high)
{
    //perform binary search
    if(low <= high)
    {
        //obtain the ascii of the left child node
        var midLeft = low + Math.floor((node.key.charCodeAt()-65-low)/2)
        //obtain the ascii of the right child node
        var midRight = node.key.charCodeAt()-65+1 + Math.floor((high-(node.key.charCodeAt()+1-65))/2)
        
        //if left still within range
        if(low<=node.key.charCodeAt()-1-65)
        {
            //create a new node to the left child
            node.left = new Node(String.fromCharCode(midLeft+65),0)
            //recurse into the left child node
            setupBST(node.left,low,node.key.charCodeAt()-1-65)
        }
        
        //if right still within range
        if(node.key.charCodeAt()+1-65<=high)
        {
            //create a new node to the right child
            node.right = new Node(String.fromCharCode(midRight+65),0)
            //recurse into the right child node
            setupBST(node.right,node.key.charCodeAt()-65+1,high)
        }
    }
}
function preorderTravesal(node)
{
    //if node is empty, go back to the parent
    if(node == null)
    {
        return
    }
    //print the current node and its value
    console.log(node.key,node.value)

    //go to the left node
    preorderTravesal(node.left)
    //go to the right node
    preorderTravesal(node.right)
}

function assignValue(node,key,value)
{
    //if node is empty, go back to the parent
    if(node == null)
    {
        return
    }
    //if the node matches the target, set the appropriate val
    if(node.key == key)
    {
        node.value = value
        return
    }

    //due to BS rules, if the target is smaller than the current node, the target must be to the left
    //if the target is smaller than the current node, go to the left
    if(node.key.charCodeAt()-65 > key.charCodeAt()-65)
    {
        assignValue(node.left,key,value)
    }
    //else the right
    else
    {
        assignValue(node.right,key,value)
    }
    
}

function getValue(node,key)
{
    //if node is empty, go back to parent
    if(node == null)
    {
        return
    }
    //if current node matches the target,return the val
    if(node.key == key)
    {
        return node.value
    }
    //if the target is smaller than current node, go to the left
    if(node.key.charCodeAt()-65 > key.charCodeAt()-65)
    {
        return getValue(node.left,key)
    }
    //else the right
    else
    {
        return getValue(node.right,key)
    }
}

//init the bst
setupBST(bst,0,25)

//list of commands to be executed
expressions = ["a 3 =","z 5 =","a z +"]
for(let index = 0;index<expressions.length;index++)
{
    //tokenise the expression
    var expression = expressions[index].split(" ")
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