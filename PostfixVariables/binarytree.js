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
    /*
        Setup the BT
    */
    //init a queue with the current node
    queue = [tree]
    index = 1

    //while the index is smaller than 26
    while (index < 26)
    {
        //pops the first node from the queue, O(N) time since nt deque
        node = queue.shift()

        //set the left child
        node.left = new Node(String.fromCharCode(index+65),0)
        index += 1
        //if the counter reaches 26, the end has been reached
        if (index==26)
        {
            break
        }
        //else, continue to assign the right node
        node.right = new Node(String.fromCharCode(index+65),0)
        index += 1
        //push the left and right child to the queue
        queue.push(node.left)
        queue.push(node.right)
    }
}

function preorderTravesal(node)
{
    //if the current node is empty, return to parent
    if(node == null)
    {
        return
    }
    //print the curr node
    console.log(node.key,node.value)
    //go left and right child
    preorderTravesal(node.left)
    preorderTravesal(node.right)
}

function assignValue(node,key,value)
{
    //if the current node is empty, return to parent
    if(node == null)
    {
        return
    }
    //if the current node is the target,set the value
    if(node.key == key)
    {
        node.value = value
        return
    }
    //go to the left and the right children
    assignValue(node.left,key,value)
    assignValue(node.right,key,value)
}

function getValue(node,key)
{
    //init the res to be undefined
    var res = undefined
    //if node is empty, return to parent
    if(node == null)
    {
        return
    }
    //if the node is the target, return its value
    if(node.key == key)
    {
        return node.value
    }
    //get the res of its left child, if res is now defined, return res
    res = getValue(node.left,key)
    if(res)
    {
        return res
    }
    res = getValue(node.right,key)
    return res
}

//init a node tree and set it up
tree = new Node("A",0)
setupTree(tree)

//list of cmds to be done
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