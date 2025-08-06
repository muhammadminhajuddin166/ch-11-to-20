//1. Comparison Operators

 
    var num1 = 10
    var num2 = 10

    if (num1 == num2) {
      console.log("Both numbers are equal.")
    } else {
      console.log("The numbers are not equal.")
    }


    var age = 17;

    if (age >= 18) {
      console.log("Eligible")
    } else {
      console.log("Not Eligible")
    }


//2. If-Else & Nested Conditions

   
    
    var marks = +prompt("Enter your marks:")

    if (marks >= 80) {
      console.log("Grade: A")
    } else if (marks >= 60) {
      console.log("Grade: B")
    } else if (marks >= 40) {
      console.log("Grade: C")
    } else {
      console.log("Grade: Faild")
    }



    var score = +prompt("Enter your score:")

    if (score > 90) {
      console.log("Evaluation: Excellent")
    } else if (score >= 70 && score <= 90) {
      console.log("Evaluation: Good")
    } else {
      console.log("Evaluation: Needs Improvement")
    }


//3. Arrays

    
    var fruits = ["Apple", "Banana", "Mango", "Orange", "Pineapple"]

    console.log("First fruit:", fruits[0])

    console.log("Last fruit:", fruits[4])

 
//4. Adding, Removing, Inserting, Extracting Elements


    var fruits = ["Apple", "Banana", "Mango"]
    console.log("Original array:", fruits)

    fruits.push("Orange")
    console.log("After push (append):", fruits)


    fruits.pop()
    console.log("After pop (remove last):", fruits)


    fruits.unshift("Pineapple")
    console.log("After unshift (add to beginning):", fruits)


    fruits.shift()
    console.log("After shift (remove first):", fruits)


    fruits.splice(1, 0, "Strawberry")
    console.log("After splice (insert at index 1):", fruits)


    var newArray = fruits.slice(2, 3)
    console.log("Original array after slice:", fruits)
    console.log("New array with extracted element:", newArray)

 
//5. For Loops



console.log("Inverse Multiplication Table of 5:")
for (var i = 10; i >= 1; i--) {
  console.log(5 * i)
}



var numbers = [12, 45, 7, 34, 23, 9]
var searchNumber = 34
var found = false

for (var i = 0; i < numbers.length; i++) {
  if (numbers[i] === searchNumber) {
    found = true
    console.log("Found")
    break
  }
}
if (!found) {
  console.log("Not Found")
}



var nums = [8, 2, 9, 5, 6, 1]

for (var i = 0; i < nums.length; i++) {
  if (nums[i] === 5) {
    console.log("Number 5 detected. Stopping loop.")
    break
  }
  console.log("Checking:", nums[i])
}
