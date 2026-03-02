import LinkedList from "./LinkedList.js"

export default class HashSet {
    constructor(capacity = 16, loadFactor = 0.75) {
        this.buckets = new Array(capacity)
        this.capacity = capacity
        this.loadFactor = loadFactor 
    }

    hash(key) {
        let hashCode = 0;
        const prime = 31;

        for (let i = 0; i < key.length; i++) {
            hashCode = (prime * hashCode + key.charCodeAt(i)) % this.capacity;
        }

    return hashCode;
    }

    set(key) {        
        let index = this.hash(key);

        if (index < 0 || index >= this.buckets.length) {
           throw new Error("Trying to access index out of bounds");
        }

        if (!this.buckets[index]) {
        if (this.length() >= (this.capacity * this.loadFactor)) {
            this.expand(key);
            return;
        }

            this.buckets[index] = new LinkedList();
            this.buckets[index].append(key)
        } else {
            let current = this.buckets[index].head

            while (current) {
                if (key === current.value) {
                    current.value = key;
                    break;
                } else {
                    if (!current.nextNode) {
                        if (this.length() >= (this.capacity * this.loadFactor)) {
                            this.expand(key);
                            return;
                        }

                        this.buckets[index].append(key)
                        break;
                    }
                    current = current.nextNode
                }
            }
        }        
    }

    get(key) {
        let index = this.hash(key);
        if (index < 0 || index >= this.buckets.length) {
           throw new Error("Trying to access index out of bounds");
        }

        let get = null;

        if (this.buckets[index]) {
            let current = this.buckets[index].head

            while (current) {
                if (key === current.value) {
                    get = current.value;
                    break;
                } else {
                    current = current.nextNode
                }
            }
        }  
        return get;
    }

    has(key) {
        let index = this.hash(key);
        if (index < 0 || index >= this.buckets.length) {
           throw new Error("Trying to access index out of bounds");
        }

        let has = false;

        if (this.buckets[index]) {
            let current = this.buckets[index].head

            while (current) {
                if (key === current.value) {
                    has = true;
                    break;
                } else {
                    current = current.nextNode
                }
            }
        }  
        return has;
    }

    remove(key) {
        let index = this.hash(key);
        if (index < 0 || index >= this.buckets.length) {
           throw new Error("Trying to access index out of bounds");
        }

        let linkedList = this.buckets[index]

        if (linkedList) {
            let prev;
            let current = linkedList.head

            while (current) {
                if (key === current.value) {
                    if (linkedList.head === current) {
                        linkedList.head = current.nextNode
                        break;
                    }
                    prev = current.nextNode
                    break;
                } else {
                    prev = current
                    current = current.nextNode
                }
            }
        }  
    }


    clear() {
        this.buckets.forEach(bucket => {
            bucket.head = null;
        })
    }

    entries(i = 0, arr = []) {
        if (i > this.capacity) {
            return arr;
        } else {
            if (!this.buckets[i]) {
                return this.entries(++i, arr);
            } else {
                let bucketArr = []
                let current = this.buckets[i].head
                while (current) {
                    bucketArr.push(current.value)
                    current = current.nextNode
                }
                return this.entries(++i, [...arr, ...bucketArr]);
            };
        }
    }

    length() {
        return this.entries().length;
    }

    expand(key) {
        const data = this.entries()
        this.capacity *= 2
        this.buckets = new Array(this.capacity)

        this.set(key) // New Item
        data.forEach(d => {
            this.set(d)
        })   // Populate existing
    }
}