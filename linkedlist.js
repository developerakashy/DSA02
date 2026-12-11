class SinglyNode {
  constructor(val, next = null) {
    this.val = val
    this.next = next
  }

  toString() {
    return this.val.toString()
  }
}

class SinglyLinkedList {
  constructor () {
    this.head = null
  }

  //Add a new node at the end
  append(val) {
    if (!this.head) {
      this.head = new SinglyNode(val)
    } else {
      let current = this.head
      while (current.next) {
        current = current.next
      }
      current.next = new SinglyNode(val)
    }
  }

  //Display linked list - O(n)
  display() {
    let elements = ""
    let current = this.head

    while (current.next) {
      elements += current.val + " -> "
      current = current.next
    }

    elements += "null"
    console.log("Singly Linked List: ", elements)
  }

  //Search for node elements - O(n)
  search(val) {
    let current = this.head

    while (current) {
      if (val === current.val) {
        return true
      }
      current = current.next
    }
    return false
  }
}

class doublyNode {
  constructor (val) {
    this.val = val
    this.next = null
    this.prev = null
  }

  toString() {
    return this.val.toString()
  }
}

class DoublyLinkedList {
  constructor() {
    this.head = null
    this.tail = null
  }

  insertAtBeginning(val) {
    let newNode = new doublyNode(val)

    if (this.head) {
      newNode.next = this.head
      this.head.prev = newNode
    }
    this.head = newNode

    if (!this.tail) {
      this.tail = newNode
    }
  }

  insertAtEnd(val) {
    let newNode = new doublyNode(val)

    if (this.tail) {
      newNode.prev = this.tail
      this.tail.next = newNode
    }

    this.tail = newNode

    if (!this.head) {
      this.head = newNode
    }
  }

  display() {
    let elements = ""
    let current = this.head

    while (current) {
      elements += current.val + " <-> "
      current = current.next
    }

    elements += "null"
    console.log("Doubly Linked List: ", elements)
  }
}

const singlyList = new SinglyLinkedList();
singlyList.append(1)
singlyList.append(3)
singlyList.append(5)
singlyList.append(7)
console.log("Head of the list: ", singlyList.head)
singlyList.display()

const searchValue = 7
const found = singlyList.search(searchValue)
console.log("Search for value " + searchValue + " in list: " + found)


const doublyList = new DoublyLinkedList();
doublyList.insertAtBeginning(1)
console.log("Head of the doubly linked list: ", doublyList.head)
doublyList.display();

doublyList.insertAtBeginning(3)
doublyList.display()

doublyList.insertAtEnd(5)
doublyList.display()