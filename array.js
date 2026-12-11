A = [1, 2, 3]
console.log("Initial Array: ", A) //output: [1,2,3]

//Append - Insert element at end of array - On average O(n)
A.push(5)
console.log("After append (add 5): ", A) //output: [1,2,3,5]

// Pop - Deleing element at end of array - O(1)
A.pop()
console.log("After pop (After removing last element): ", A) //output: [1,2,3]

// Insert not at end of array - O(n)
A.splice(2, 0, 5)
console.log("After insert (5 at index 2): ", A) //output: [1,2,5,3]

//Modify and element - O(1)
A[0] = 7;
console.log("After modifying element at index 0 to 7: ", A) //output: [7,2,5,3]

//Accessing element at given index i - O(1)
console.log("Element at index 2: ", A[2]) //output: [5]

//Checking if array has an element - O(n)
if (A.includes(7)) {
  console.log("Array contains 7: true") //output: true
}

//Checking length - O(1)
console.log("Length of Array: ", A.length) //output: 4

//strings
let s = "hello"
let b = s + "z"

//Append to end of string - O(n)
console.log("String after append of z: ", b) //output: "helloz"

//Check if something is in string - O(n)
if (s.includes("f")) {
  console.log("String contains f: ", true) //output: This line won't print as "f" is not in hello
}

// Access positions - O(1)
console.log("Character at index 2: ", s.charAt(2)) //output: l

// check length of string - O(1)
console.log("Length of string s: ", s.length) //output: 5