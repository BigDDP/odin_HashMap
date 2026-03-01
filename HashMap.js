import LinkedList from "./LinkedList.js"

export default class HashMap {
    constructor(capacity = 16, loadFactor = 0.75) {
        this.capacity = capacity
        this.buckets = new Array(16)
        this.loadFactor = loadFactor 
    }

    hash(key) {
        let hashCode = 0;
        const prime = 31;

        for (let i = 0; i < key.length; i++) {
            hashCode = prime * hashCode + key.charCodeAt(i);
        }

    return hashCode % this.capacity;
    }

    set(key, value) {
        


        let index = this.hash(key)

        if (index < 0 || index >= this.buckets.length) {
           throw new Error("Trying to access index out of bounds");
        }

        if (!this.buckets[index]) {
            this.buckets[index] = new LinkedList();
            this.buckets[index].append({[key]: value})
        } else {
            let current = this.buckets[index].head

            while (current) {
                if ([key] in current.value) {
                    current.value = {[key]: value}
                } else {
                    if (!current.nextNode) {
                        this.buckets[index].append({[key]: value})
                        break;
                    }
                    current = current.nextNode
                }
            }
        }        
    }

    get(key) {

    }

    has(key) {
        
    }

    remove(key) {
        
    }

    length() {
        
    }

    clear() {
        
    }

    keys() {
        
    }

    values() {
        
    }

    entries() {
        let printArr = [];
        for (let i = 0; i < this.buckets.length; i++) {
                let bucketArr = []

                if (!this.buckets[i]) {
                    bucketArr.push('[]')
                } else {
                    let current = this.buckets[i].head
                    while (current) {
                        let v = current.value
                        bucketArr.push(`[${Object.keys(v)},${Object.values(v)}]`)
                        current = current.nextNode
                    }
                }

                printArr = [...printArr, bucketArr]
            };

        return printArr;
    }

    expand(key, value) {

    }
}