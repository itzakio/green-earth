## Answer of the following questions:

### 1. What is the difference between var, let, and const?

**Answer:** These three are keywords use to declare variable in javascript. The purpose is same, but there are some major difference between var, let and const.

- **var:** var is the old way to declare variable in javascript. But it has some issue. var is function scoped so we can access it from outside of a block. It hoisted to top and initialized with undefined. It also can be re-declared and updated.

**Example:**
```javascript
var name = "Abu Saleh";
```

- **let:** let is latest version to declare variable in javascript. It is block scoped, So we can't access the value outside from block. let hoisted only inside a temporal dead zone, So access before initialization get error. let can be updated but can't redeclared.

**Example:**
```javascript
let age = 23;
```

- **const:** const is also latest version to declare variable in javascript. It is block scoped, So we can't access the value outside from block. let hoisted only inside a temporal dead zone, So access before initialization get error. const can't be updated or redeclared.

**Example:**
```javascript
const isStudent = true;
```

---

### 2. What is the difference between map(), forEach(), and filter()

**Answer:** forEach(), map(), and filter() are all array methods in JavaScript.

- **forEach():** forEach is a array method in javascript is used to loop through each item in array. It executes a function for each element and does not return anything. It returns undefined.

**Example:**
```javascript
const numbers = [10, 20, 30];
numbers.forEach(num => console.log(num * 2));

//Output: 20, 40, 60
```

- **map():** map is a array method in javascript is used to loop through each item in array and transforms them and return a new array with the results.

**Example:**
```javascript
const numbers = [10, 20, 30];
const doubled = numbers.map(num => num * 2);
console.log(doubled);

//Output: [20, 40, 60]
```

- **filter():** filter is a array method in javascript is used to loop through each item in array with a condition and return a new array with those element who pass the condition.

**Example:**
```javascript
const numbers = [1, 2, 3, 4, 5];
const even = numbers.filter(num => num % 2 === 0);
console.log(even);

//Output: [2, 4]
```
---

### 3. What are arrow functions in ES6?

**Answer:** Arrow Functions is the shorter way to write functions in javascript. ES6 introduced arrow functions in 2015. In arrow function no need to write function keyword and if the function in single line it return value automatically.

**Example:**
```javascript
const sum = (a, b) => a + b;
console.log(sum(2, 3));
```

---

### 4. How does destructuring assignment work in ES6?

**Answer:** Destructuring assignment in ES6 is the method to unpack the value from array or objects into separate variables. For this method code looks more cleaner and easy to understand.

**Example:**
<br>
**Array destructuring:** 
- You can pull out values from an array into variables:

```javascript
const numbers = [10, 20, 30];
let [x, y, z] = numbers;

console.log(x, y, z); // 10, 20, 30
```
- You can also skip values:
```javascript
const [first, , third] = [1, 2, 3];
console.log(first, third); // 1 3
```

- You can set default values:
```javascript
const [a = 100, b = 200] = [50];
console.log(a, b); // 50, 200
```

<br>

**Object destructuring:** 
- You can extract values from objects by matching keys:
```javascript
const user = { name: "Abu Saleh", age: 23 };
let { name, age } = user;
console.log(name); // Abu Saleh
console.log(age);  // 23
```

- You can rename variables while destructuring:
```javascript
const user = { name: "Abu Saleh", age: 23 };
const { name: username, age: years } = user;
console.log(username); // Abu Saleh
console.log(years);  // 23
```

- You can set default values:
```javascript
const user = { name: "Abu Saleh", age: 23 };
const { country = "Bangladesh" } = user;
console.log(country); // Bangladesh
```

---

### 5. Explain template literals in ES6. How are they different from string concatenation?

**Answer:** Template literals is the new way to work with strings in ES6. Template literals written using backticks (`).
<br><br>
In normal string concatenation we had to use (+), and for that the code get messy and hard to read long strings.

**Example:**
```javascript
const name = "Abu Saleh";
const age = 23;

const myInfo = "My name is " + name + " and I am " + age + " years old.";
console.log(myInfo);
//Output: My name is Abu Saleh and I am 23 years old.
```

But in template literals use backticks and ${ } to insert variables in easy and cleaner way. Also we can write multi line string easily. No need to use (\n).

**Example:**
```javascript
const name = "Abu Saleh";
const age = 23;

const myInfo = `My name is ${name} and I am ${age} years old.`;
console.log(myInfo);
//Output: My name is Abu Saleh and I am 23 years old.
```

- You can write expression inside ${ }:
```javascript
const a = 5
const b = 10;

console.log(`Sum = ${a + b}`); 
//Output: Sum = 15
```

- You can calls function inside ${ }:
```javascript
const person = "Abu Saleh";
function greet(name) { return name; }

console.log(`Hi ${greet(person)}, Welcome to Programming Hero!`); 
// Output: Hi Abu Saleh, Welcome to Programming Hero!
```

