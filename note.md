

# **JavaScript **

## **1. What is JavaScript?**

* JavaScript is a **computer language** that makes websites **do things**.
* Without JavaScript:

* Websites are like **pictures** (they don’t move).
* With JavaScript:

  * Websites can **change**, **move**, and **respond** when you click.

💡 **Example:** When you click a button and it changes color – that’s JavaScript!

---

## **2. Where Do We Use JavaScript?**

* In **websites** (games, animations, buttons, forms)
* In **apps** and **games**
* Even in **robots** and **smart devices**

---

## **3. How to Write JavaScript**

* You write JavaScript in a **text editor** like:

  * VS Code
  * Notepad
* Save the file as `.html` and put `<script>` tags inside.

### **Example HTML + JavaScript**

```html
<!DOCTYPE html>
<html>
<head>
  <title>My First JS</title>
</head>
<body>
  <h1>Hello!</h1>
  <button onclick="sayHello()">Click Me</button>

  <script>
    function sayHello() {
      alert("Hello, friend!");
    }
  </script>
</body>
</html>
```

---

## **4. First Steps in JavaScript**

### **a. Writing Text**

```javascript
console.log("Hello World!");
```

This shows **Hello World!** in the console.

---

### **b. Variables**

Variables are like **boxes** that hold things.

```javascript
let name = "Tom";
console.log(name);
```

---

### **c. Math**

You can do math:

```javascript
let sum = 2 + 3;
console.log(sum); // 5
```

---

### **d. Changing a Webpage**

```javascript
document.body.style.background = "lightblue";
```

---

## **5. Fun Things to Try**

- Make a button that changes color when clicked
- Make your name show when you press a button
- Change the background color every time you click

---

## **6. Practice Time**

### **Task 1:** Show your name in the console.

```javascript
console.log("My name is ____");
```

### **Task 2:** Add two numbers and show the result.

```javascript
let a = 5;
let b = 7;
console.log(a + b);
```

### **Task 3:** Change background color when you click a button.

---
