import LinkedList from "./LinkedList.js"

export default class HashMap {
    constructor(capacity = 16, loadFactor = 0.75) {
        this.buckets = new Array(capacity)
        this.capacity = capacity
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
        let index = this.hash(key);

        if (index < 0 || index >= this.buckets.length) {
           throw new Error("Trying to access index out of bounds");
        }

        if (!this.buckets[index]) {
        if (this.length() >= (this.capacity * this.loadFactor)) {
            this.expand(key, value);
            return;
        }

            this.buckets[index] = new LinkedList();
            this.buckets[index].append({[key]: value})
        } else {
            let current = this.buckets[index].head

            while (current) {
                if (key === Object.keys(current.value)[0]) {
                    current.value = {[key]: value}
                    break;
                } else {
                    if (!current.nextNode) {
                        if (this.length() >= (this.capacity * this.loadFactor)) {
                            this.expand(key, value);
                            return;
                        }

                        this.buckets[index].append({[key]: value})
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
                if (key === Object.keys(current.value)[0]) {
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
                if (key === Object.keys(current.value)[0]) {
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
                if (key === Object.keys(current.value)[0]) {
                    if (linkedList.head === current) {
                        linkedList.head = current.nextNode
                        break;
                    }
                    prev = current.nextNode
                    break;
                } else {
                    let prev = current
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

    keys(i = 0, arr = []) {
        if (i > this.capacity) {
            return arr;
        } else {
            if (!this.buckets[i]) {
                return this.keys(++i, arr);
            } else {
                let bucketArr = []
                let current = this.buckets[i].head
                while (current) {
                    bucketArr.push(Object.keys(current.value)[0])
                    current = current.nextNode
                }
                return this.keys(++i, [...arr, ...bucketArr]);
            };
        }
    }

    values(i = 0, arr = []) {
        if (i > this.capacity) {
            return arr;
        } else {
            if (!this.buckets[i]) {
                return this.values(++i, arr);
            } else {
                let bucketArr = []
                let current = this.buckets[i].head
                while (current) {
                    bucketArr.push(Object.values(current.value)[0])
                    current = current.nextNode
                }
                return this.values(++i, [...arr, ...bucketArr]);
            };
        }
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
        return this.entries().length
    }

    expand(key, value) {
        console.log(key, value)
        const data = this.entries()
        this.capacity *= 2
        this.buckets = new Array(this.capacity)

        this.set(key, value) // New Item
        data.forEach(d => {
            this.set(Object.keys(d)[0], Object.values(d)[0])
        })   // Populate existing
    }
}