class HashNode
{
    constructor(key,value)
    {
        this.key = key
        this.value = value
    }
}

class Hashtable
{
    constructor()
    {
        this.storage = [null]
        this.filled = 0
        this.size = 1
        this.loadFactor = 0
    }
    
    add(key,value)
    {
        //get the index for the key
        var asciiIndex = this.getAsciiIndex(key)
        //use the index to create a new node and put the node in the storage arr
        if(this.storage[asciiIndex] != null)
        {
            //if the index to be filled is already filled but have differing key, rehash again
            if(this.storage[asciiIndex].key != key)
            {
                this.rehash()
            }
            asciiIndex = this.getAsciiIndex(key)
        }

        this.storage[asciiIndex] = new HashNode(key,value)

        //increase the filled counter by 1 and check updated loadfactor for rehash
        this.filled += 1
        this.checkSize()
    }

    getAsciiIndex(key)
    {
        var asciiIndex = 0
        //for every letter in the key, get the total sum of their letter index
        for(var index = 0;index < key.length;index++)
        {
            asciiIndex += (key[index].charCodeAt()-65) 
        }
        //use the sum to modulo to get the index
        return asciiIndex % this.size
    }

    checkSize()
    {
        this.loadFactor = this.filled/this.size
        if(this.loadFactor >= 0.5)
        {
            this.rehash()
        }
    }

    rehash()
    {
        //put all the items in the hashmap to a temp arr
        var temp = this.pushToTemp()
        //reset the storage to be empty
        this.storage = []
        //double the size of the storage
        this.size *= 2
        //fill the storage with null based on the new size
        for(var index = 0;index < this.size;index++)
        {
            this.storage.push(null)
        }
        //for all items in temp, rehash them into their new loc
        for(var index = 0;index < temp.length;index++)
        {
            var asciiIndex = this.getAsciiIndex(temp[index].key)
            this.storage[asciiIndex] = temp[index]
        }
    }

    pushToTemp()
    {
        var temp = []
        //for non null values, push to temp arr
        for(var index = 0;index < this.storage.length;index++)
        {
            if(this.storage[index]!=null)
            {
                temp.push(this.storage[index])
            }
        }
        return temp
    }

    print()
    {
        console.log(this.storage)
    }

    search(key)
    {
        var asciiIndex = this.getAsciiIndex(key)
        if(this.storage[asciiIndex] == null)
        {
            return null
        }
        return this.storage[asciiIndex].value
    }
}

dict1 = new Hashtable()
expressions = ["a 3 =","a 5 =","a z +"]
for(let index = 0;index<expressions.length;index++)
{
    var expression = expressions[index].split(" ")
    var first = expression[0].toUpperCase()
    var second = expression[1].toUpperCase()
    console.log(dict1.storage)
    switch(expression[2])
    {
        case("="):
            if(isNaN(expression[1]))
            {
                //if the expression is a variable assignment using another variable
                value = dict1.search(second)
                dict1.add(first,value)
            }
            else
            {
                //if the expression is a variable assignment with an int
                dict1.add(first,Number(second))
            }
            break
        case("+"):
            firstValue = dict1.search(first)
            secondValue = dict1.search(second)
            console.log(firstValue+secondValue) 
            break
        case("-"):
            firstValue = dict1.search(first)
            secondValue = dict1.search(second)
            console.log(firstValue-secondValue)
            break
        case("*"):
            firstValue = dict1.search(first)
            secondValue = dict1.search(second)
            console.log(firstValue*secondValue)
            break
        case("/"):
            firstValue = dict1.search(first)
            secondValue = dict1.search(second)
            console.log(firstValue/secondValue)
            break
        default:
            console.log("Invalid expression")
            break
    }
}