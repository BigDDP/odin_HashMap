class Node {
    constructor(value) {
        this.value = value;
        this.nextNode = null;
    }
}

export default class LinkedList {
    constructor() {
        this.head = null;
    }

    append(value) {
        let newNode = new Node(value);
        if (!this.head) {
            this.head = newNode;
            return;
        }
        let current = this.head;
        while (current.nextNode) {
            current = current.nextNode;
        }
        current.nextNode = newNode;
    }

    prepend(value) {
        let newNode = new Node(value);

        if (!this.head) {
            this.head = newNode;
            return;
        }

        newNode.nextNode = this.head;
        this.head = newNode;
    }

    insertAt(index, ...values) {
        let indexNextNode;
        let currentNode = this.head;

        for (let i = 1; i < index; i++) {

            currentNode = currentNode.nextNode;

            if (!currentNode) throw new RangeError("Error Text");
            if ( i === index - 1 ) {
                indexNextNode = currentNode.nextNode
            };
        }

        let prevLoopNode = currentNode

        for ( let i = 0; i < values.length; i++ ) {
            let newNode = new Node(values.at(i));
            prevLoopNode.nextNode = newNode
            prevLoopNode = newNode;
        }

        prevLoopNode.nextNode = indexNextNode;
    }

    removeAt(index) {
        let indexPrevNode;
        let currentNode = this.head;
        let indexNextNode;

        for (let i = 1; i < index; i++) {

            currentNode = currentNode.nextNode;

            if (!currentNode) throw new RangeError("Error Text");
            if ( i === index - 2 ) {
                indexPrevNode = currentNode
            };
            if ( i === index - 1 ) {
                indexNextNode = currentNode.nextNode
            };
        }
        
        indexPrevNode.nextNode = indexNextNode
    }

    pop() {
        let head = list.head
        list.head = head.nextNode
    }

    getHead() {
        console.log("6. HeadNode: ", this.head)
    }

    getTail() {
        let current = this.head;

        while (current) {
            if (current.nextNode === null) console.log("7. TailNode: ", current);
            current = current.nextNode;
        }
    }

    at(index) {
        let currentNode = this.head;

        for (let i = 1; i < index; i++) {

            currentNode = currentNode.nextNode;

            if (!currentNode) throw new RangeError("Error Text");
        }

        console.log(`8. At index(${index}) returns`, currentNode)
    }

    contains(value) {
        let current = this.head
        let exists = false;

        while (current) {
            if (current.value === value) {
                exists = true
                break;
            }

            current = current.nextNode;
        }

        console.log(`4. Value "${value}" exists in List? `, exists)
    }

    findIndex(value) {
        let current = this.head
        let index = 1;

        while (current) {
            if (current.value === value) {
                break;
            }

            if (!current.nextNode) {
                index = -1
            } else {
                index++
            }

            current = current.nextNode 
        }
        
        console.log(`5. Item index for value "${value}" `, index)
    }

    size() {
        let current = this.head
        let size = 0

        while (current) {
            current = current.nextNode;
            size++
        }

        console.log("Size: ", size)
    }

    toString(msg) {
        let current = this.head;
        let result = "";
        while (current) {
            result += current.value + " -> ";
            current = current.nextNode;
        }
        console.log(msg)
        console.log("Result: ", result + "null");
    }

}