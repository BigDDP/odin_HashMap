import HashMap from "./HashMap.js"

const hashMap = new HashMap();

hashMap.set('apple', 'red');
hashMap.set('banana', 'yellow');
hashMap.set('carrot', 'orange');
hashMap.set('dog', 'brown');
hashMap.set('elephant', 'gray');
hashMap.set('frog', 'green');
hashMap.set('grape', 'purple');
hashMap.set('hat', 'black');
hashMap.set('ice cream', 'white');
hashMap.set('jacket', 'blue');
hashMap.set('kite', 'pink');
hashMap.set('lion', 'golden');
console.log("1: ", hashMap.entries());

// hashMap.length() // Should be 12.
// console.log("1. Load Should be 0.75: ", hashMap.loadFactor);
// console.log("1. Capacity Should be 16: ", hashMap.capacity);

// hashMap.set('', '')
// hashMap.set('', '')
// hashMap.set('', '')
// hashMap.length() // Should be 12.
// console.log("2. Load Should be 0.75: ", hashMap.loadFactor);
// console.log("2. Capacity Should be 16: ", hashMap.capacity);

// hashMap.set('moon', 'silver')
// hashMap.length() // Should be 13.
// console.log("3. Load Should be 0.75: ", hashMap.loadFactor);
// console.log("3. Capacity Should be 16: ", hashMap.capacity);

// hashMap.set('', '')
// hashMap.set('', '')
// hashMap.set('', '')
// // hashMap.length() // Should be 12.
// console.log("2. Load Should be 0.75: ", hashMap.loadFactor);
// console.log("2. Capacity Should be 16: ", hashMap.capacity);

// other hashMaps