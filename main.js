class HashMap {
    constructor(capacity = 16, loadFactor = 0.75) {
        this.buckets = new Set(capacity)
        this.loadFactor = loadFactor 
    }
}

class HashMap {
    constructor(capacity = 16, loadFactor = 0.75) {
        this.buckets = new Array(capacity)
        this.loadFactor = loadFactor 
    }

    hash(key, capacity) {
        let hashCode = 0;

        const primeNumber = 31;
        for (let i = 0; i < key.length; i++) {
            hashCode = (primeNumber * hashCode + key.charCodeAt(i)) % capacity;
        }

        return hashCode;
    } 

    set(key, value) {
        // get Old value if exists
        // Save New value.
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
        
    }

    expandHash() {
        
    }
}


const test = new HashMap() // or HashMap() if using a factory

// test.set('apple', 'red')
// test.set('banana', 'yellow')
// test.set('carrot', 'orange')
// test.set('dog', 'brown')
// test.set('elephant', 'gray')
// test.set('frog', 'green')
// test.set('grape', 'purple')
// test.set('hat', 'black')
// test.set('ice cream', 'white')
// test.set('jacket', 'blue')
// test.set('kite', 'pink')
// test.set('lion', 'golden')

// test.length() // Should be 12.
// console.log("1. Load Should be 0.75: ", test.loadFactor);
// console.log("1. Capacity Should be 16: ", test.capacity);

// test.set('', '')
// test.set('', '')
// test.set('', '')
// test.length() // Should be 12.
// console.log("2. Load Should be 0.75: ", test.loadFactor);
// console.log("2. Capacity Should be 16: ", test.capacity);

// test.set('moon', 'silver')
// test.length() // Should be 13.
// console.log("3. Load Should be 0.75: ", test.loadFactor);
// console.log("3. Capacity Should be 16: ", test.capacity);

// test.set('', '')
// test.set('', '')
// test.set('', '')
// // test.length() // Should be 12.
// console.log("2. Load Should be 0.75: ", test.loadFactor);
// console.log("2. Capacity Should be 16: ", test.capacity);

// other tests