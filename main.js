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
console.log("1: ", hashMap.entries()); // Should be 12
console.log("1. Load Should be 0.75: ", hashMap.loadFactor);
console.log("1. Capacity Should be 16: ", hashMap.capacity);

hashMap.set('kite', 'brown');
hashMap.set('lion', 'red');
hashMap.set('jacket', 'red');
console.log("2: ", hashMap.entries()); // Should be 12
console.log("2. Load Should be 0.75: ", hashMap.loadFactor);
console.log("2. Capacity Should be 16: ", hashMap.capacity);

hashMap.set('moon', 'silver')
console.log("3: ", hashMap.entries()); // Should be 13
console.log(hashMap)
console.log("3. Load Should be 0.75: ", hashMap.loadFactor);
console.log("3. Capacity Should be 32: ", hashMap.capacity);

hashMap.set('ice cream', 'purple');
hashMap.set('jacket', 'orange');
hashMap.set('kite', 'violet');
hashMap.set('lion', 'aqua');
console.log("4: ", hashMap.entries()); // Should be 13
console.log("4. Load Should be 0.75: ", hashMap.loadFactor);
console.log("4. Capacity Should be 32: ", hashMap.capacity);

console.log("5. ", hashMap.keys())

console.log("6. ", hashMap.values())

console.log("7. Length is 13", hashMap.length())

console.log("8. {moon, silver}", hashMap.get('moon'))
console.log("8. {elephant, gray}", hashMap.get('elephant'))
console.log("8. Error", hashMap.get('34w6'))

console.log("9. true", hashMap.has('moon'))
console.log("9. true", hashMap.has('elephant'))
console.log("9. False", hashMap.has('34w6'))

hashMap.remove('kite')
hashMap.remove('hat')
hashMap.remove('ice cream')
console.log("10. ", hashMap.entries()); // Should be 10

hashMap.clear()
console.log("11. ", hashMap.entries()); // Should be 0