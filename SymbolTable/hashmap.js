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
    
    insert(key,value)
    {
        var asciiIndex = this.getAsciiIndex(key)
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

    delete(key)
    {
        var asciiIndex = this.getAsciiIndex(key)
        if(this.storage[asciiIndex] == null)
        {
            console.log("Key does not exist")
        }
        else
        {
            this.storage[asciiIndex] = null
            this.filled -= 1
        }
    }
}

dict1 = new Hashtable()

dict1.insert("Name",92301829)
dict1.insert("Name",99999)
console.log(dict1.print())
console.log(dict1.search("Name"))
dict1.delete("Name")