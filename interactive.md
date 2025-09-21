simple **personal website** that includes **HTML, CSS, and JavaScript** to make it interactive:

---

### ✅ Features:

* Profile section with name and bio
* Image gallery
* **Interactive button** to change background color
* **Click event** to show a welcome message

---

### **Full Code Example**

```html
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>My Personal Website</title>
    <style>
        body {
            font-family: Arial, sans-serif;
            text-align: center;
            margin: 0;
            padding: 0;
            background-color: #f4f4f4;
        }

        header {
            background-color: #4CAF50;
            color: white;
            padding: 15px;
            font-size: 24px;
        }

        .profile-card {
            background: white;
            max-width: 300px;
            margin: 20px auto;
            border-radius: 10px;
            box-shadow: 0 4px 6px rgba(0,0,0,0.1);
            padding: 20px;
        }

        .profile-card img {
            width: 100%;
            border-radius: 50%;
        }

        .gallery {
            display: flex;
            justify-content: center;
            gap: 10px;
            margin: 20px;
        }

        .gallery img {
            width: 100px;
            border-radius: 10px;
            cursor: pointer;
        }

        button {
            padding: 10px 15px;
            background: #4CAF50;
            color: white;
            border: none;
            border-radius: 5px;
            margin-top: 15px;
            cursor: pointer;
            font-size: 16px;
        }

        button:hover {
            background: #45a049;
        }
    </style>
</head>
<body>
    <header>Welcome to My Website</header>

    <div class="profile-card">
        <img src="https://via.placeholder.com/150" alt="Profile Picture">
        <h2>John Doe</h2>
        <p>Hello! I'm learning HTML, CSS, and JavaScript.</p>
        <button onclick="showMessage()">Say Hello</button>
        <button onclick="changeBackground()">Change Background</button>
    </div>

    <h3>My Gallery</h3>
    <div class="gallery">
        <img src="https://via.placeholder.com/100/ff0000" onclick="alert('You clicked the red image!')">
        <img src="https://via.placeholder.com/100/00ff00" onclick="alert('You clicked the green image!')">
        <img src="https://via.placeholder.com/100/0000ff" onclick="alert('You clicked the blue image!')">
    </div>

    <script>
        function showMessage() {
            alert("Hello! Welcome to my personal site.");
        }

        function changeBackground() {
            const colors = ["#f4f4f4", "#d1e7dd", "#ffe5b4", "#f8d7da"];
            const randomColor = colors[Math.floor(Math.random() * colors.length)];
            document.body.style.backgroundColor = randomColor;
        }
    </script>
</body>
</html>
```

---

### ✅ What you will learn

✔ How **HTML structures** a page
✔ How **CSS styles** elements
✔ How **JavaScript adds interactivity**
✔ Events like `onclick` and DOM manipulation

