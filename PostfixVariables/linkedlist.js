class Node
{
    constructor(key,value)
    {
        this.key = key
        this.value = value
        this.next = null
    }
}

function addNode(node,key,value)
{
    //go through the entire linkedList to the last node to attach a node at the end
    while(node.next != null)
    {
        node = node.next
    }
    node.next = new Node(key,value)
}

function initLinkedList()
{
    //create a pointer to a node instance
    var linkedList = new Node("A",0)
    
    //add 25 nodes
    for(var letter = 1;letter < 26;letter++)
    {
        addNode(linkedList,String.fromCharCode(letter+65),0)
    }
    
    return linkedList
}

function printLinkedList(node)
{   
    while(node != null)
    {
        console.log(node.key,node.value)
        node = node.next
    }
}

function assignNode(node,key,value)
{
    //while the current node is not null
    while(node != null)
    {
        //if the current node is the target
        if(node.key == key)
        {
            node.value = value
            break
        }
        node = node.next
    }
}

function getValue(node,key)
{
    //while the current node is not null
    while(node != null)
    {
        //if the current node is the target
        if(node.key == key)
        {
            return node.value
        }
        node = node.next
    }
}

//init a linked list of size 26 with all the alphabet value set to 0
linkedList = initLinkedList()

expressions = ["a 3 =","z 5 =","a z +"]
for(let index = 0;index<expressions.length;index++)
{
    var expression = expressions[index].split(" ")
    var first = expression[0].toUpperCase()
    var second = expression[1].toUpperCase()
    switch(expression[2])
    {
        case("="):
            if(isNaN(expression[1]))
            {
                //if the expression is a variable assignment using another variable
                value = getValue(linkedList,second)
                assignNode(linkedList,first,value)
            }
            else
            {
                //if the expression is a variable assignment with an int
                assignNode(linkedList,first,Number(second))
            }
            break
        case("+"):
            firstValue = getValue(linkedList,first)
            secondValue = getValue(linkedList,second)
            console.log(firstValue+secondValue)
            break
        case("-"):
            firstValue = getValue(linkedList,first)
            secondValue = getValue(linkedList,second)
            console.log(firstValue-secondValue)
            break
        case("*"):
            firstValue = getValue(linkedList,first)
            secondValue = getValue(linkedList,second)
            console.log(firstValue*secondValue)
            break
        case("/"):
            firstValue = getValue(linkedList,first)
            secondValue = getValue(linkedList,second)
            console.log(firstValue/secondValue)
            break
        default:
            console.log("Invalid expression")
            break
    }
}