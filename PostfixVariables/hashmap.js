const prompt = require("prompt-sync")()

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
        var asciiIndex = this.getAsciiIndex(key)
        this.storage[asciiIndex] = new HashNode(key,value)
        this.filled += 1
        this.checkSize()
    }

    getAsciiIndex(key)
    {
        var asciiIndex = 0
        for(var index = 0;index < key.length;index++)
        {
            asciiIndex += (key[index].charCodeAt()-65) 
        }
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
        var temp = this.pushToTemp()
        this.storage = []
        this.size *= 2
        for(var index = 0;index < this.size;index++)
        {
            this.storage.push(null)
        }
        for(var index = 0;index < temp.length;index++)
        {
            var asciiIndex = this.getAsciiIndex(temp[index].key)
            this.storage[asciiIndex] = temp[index]
        }
    }

    pushToTemp()
    {
        var temp = []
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