# Responsive Frontend Interface — Project 1 Guide

Based on your DecodeLabs Full Stack Development Project 1.

## Project Goal

Build a responsive frontend interface using:

* HTML5
* CSS3
* Basic JavaScript

The website should:

* Work on mobile, tablet, and desktop
* Use semantic HTML
* Have a clean modern UI
* Use Flexbox and CSS Grid
* Be mobile-first

---

# STEP 1 — Create the Project Folder

Create a folder on your desktop:

```txt
responsive-interface-project
```

Inside it create these files and folders:

```txt
responsive-interface-project/
│
├── index.html
├── about.html
├── contact.html
│
├── css/
│   └── style.css
│
├── js/
│   └── main.js
│
├── images/
│
└── README.md
```

---

# STEP 2 — Open the Project in VS Code

1. Open VS Code
2. Click:

```txt
File → Open Folder
```

3. Select:

```txt
responsive-interface-project
```

---

# STEP 3 — Build the HTML Structure

Open `index.html`

Paste this starter structure:

```html
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Responsive Frontend Interface</title>

  <link rel="stylesheet" href="css/style.css">
</head>
<body>

  <header>
    <nav class="navbar">
      <h1 class="logo">DecodeLabs</h1>

      <ul class="nav-links">
        <li><a href="#">Home</a></li>
        <li><a href="#">About</a></li>
        <li><a href="#">Services</a></li>
        <li><a href="#">Contact</a></li>
      </ul>

      <button class="menu-btn">☰</button>
    </nav>
  </header>

  <main>

    <section class="hero">
      <div class="hero-text">
        <h2>The Future of Digital Craft</h2>
        <p>
          Build responsive modern interfaces using HTML,
          CSS and JavaScript.
        </p>

        <button>Get Started</button>
      </div>

      <div class="hero-image">
        <img src="https://images.unsplash.com/photo-1498050108023-c5249f4df085"
             alt="Coding Setup">
      </div>
    </section>


    <section class="features">

      <article class="card">
        <h3>Responsive Design</h3>
        <p>Layouts that adapt to all screen sizes.</p>
      </article>

      <article class="card">
        <h3>Modern UI</h3>
        <p>Clean and professional user interfaces.</p>
      </article>

      <article class="card">
        <h3>Accessibility</h3>
        <p>Semantic HTML and readable structures.</p>
      </article>

    </section>

  </main>

  <footer>
    <p>© 2026 DecodeLabs Internship Project</p>
  </footer>

  <script src="js/main.js"></script>
</body>
</html>
```

---

# STEP 4 — Add CSS Styling

Open:

```txt
css/style.css
```

Paste this code:

```css
* {
  margin: 0;
  padding: 0;
  box-sizing: border-box;
}

body {
  font-family: Arial, sans-serif;
  background: #f4f4f4;
  color: #222;
  line-height: 1.6;
}

img {
  width: 100%;
  display: block;
}

.navbar {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 1rem 2rem;
  background: white;
  position: sticky;
  top: 0;
}

.logo {
  color: #2563eb;
}

.nav-links {
  display: flex;
  gap: 1rem;
  list-style: none;
}

.nav-links a {
  text-decoration: none;
  color: #222;
  font-weight: bold;
}

.menu-btn {
  display: none;
  background: none;
  border: none;
  font-size: 1.5rem;
  cursor: pointer;
}

.hero {
  display: grid;
  grid-template-columns: 1fr;
  gap: 2rem;
  padding: 3rem 2rem;
  align-items: center;
}

.hero-text h2 {
  font-size: clamp(2rem, 5vw, 4rem);
  margin-bottom: 1rem;
}

.hero-text p {
  margin-bottom: 1.5rem;
}

.hero-text button {
  padding: 12px 24px;
  border: none;
  background: #2563eb;
  color: white;
  border-radius: 8px;
  cursor: pointer;
}

.hero-image img {
  border-radius: 15px;
}

.features {
  display: grid;
  grid-template-columns: 1fr;
  gap: 1.5rem;
  padding: 2rem;
}

.card {
  background: white;
  padding: 2rem;
  border-radius: 12px;
  box-shadow: 0 5px 15px rgba(0,0,0,0.1);
}

footer {
  text-align: center;
  padding: 2rem;
  background: #111827;
  color: white;
}

/* TABLET */
@media (min-width: 768px) {

  .hero {
    grid-template-columns: 1fr 1fr;
  }

  .features {
    grid-template-columns: repeat(2, 1fr);
  }
}

/* DESKTOP */
@media (min-width: 1024px) {

  .features {
    grid-template-columns: repeat(3, 1fr);
  }
}

/* MOBILE NAVIGATION */
@media (max-width: 768px) {

  .nav-links {
    position: absolute;
    top: 70px;
    right: 0;
    background: white;
    flex-direction: column;
    width: 200px;
    padding: 1rem;
    display: none;
  }

  .nav-links.active {
    display: flex;
  }

  .menu-btn {
    display: block;
  }
}
```

---

# STEP 5 — Add JavaScript

Open:

```txt
js/main.js
```

Paste:

```javascript
const menuBtn = document.querySelector('.menu-btn');
const navLinks = document.querySelector('.nav-links');

menuBtn.addEventListener('click', () => {
  navLinks.classList.toggle('active');
});
```

This creates a responsive mobile menu.

---

# STEP 6 — Run the Website

Method 1:

Install the VS Code extension:

```txt
Live Server
```

Then:

1. Right-click `index.html`
2. Click:

```txt
Open with Live Server
```

---

# STEP 7 — Make It Mobile First

Your project should first work perfectly on:

```txt
360px width phones
```

Then expand to:

* Tablets (768px)
* Desktop (1024px)

This is called:

```txt
Mobile First Design
```

---

# STEP 8 — Improve the UI

Now customize:

* Fonts
* Colors
* Hero section
* Cards
* Buttons
* Footer
* Animations

Recommended Fonts:

* Inter
* Montserrat
* Roboto

You can import fonts from:

```txt
https://fonts.google.com
```

---

# STEP 9 — Add Hover Effects

Example:

```css
.card:hover {
  transform: translateY(-10px);
  transition: 0.3s;
}

button:hover {
  opacity: 0.8;
}
```

---

# STEP 10 — Add Accessibility

Important rules:

* Use semantic tags
* Add alt text to images
* Use readable font sizes
* Keep good contrast

Example:

```html
<img src="image.jpg" alt="Developer working on laptop">
```

---

# STEP 11 — Final Checklist

Before submitting:

## Your project MUST:

✅ Be responsive

✅ Use semantic HTML

✅ Use CSS Grid/Flexbox

✅ Have clean UI

✅ Work on phone and desktop

✅ Use JavaScript interactions

✅ Have organized folders

---

# STEP 12 — Upload to GitHub

Open terminal in VS Code:

```bash
git init
```

```bash
git add .
```

```bash
git commit -m "First responsive frontend project"
```

Create a repository on:

```txt
GitHub
```

Then connect it:

```bash
git remote add origin YOUR_REPOSITORY_LINK
```

```bash
git push -u origin main
```

---

# STEP 13 — Deploy the Website

You can deploy using:

* GitHub Pages
* Netlify
* Vercel

Recommended for beginners:

```txt
Netlify
```

---

# STEP 14 — Extra Features (Optional)

After finishing the basics, add:

* Dark mode
* Scroll animations
* Testimonials section
* Contact form
* Smooth scrolling
* Image gallery
* Loading animation

---

# What You Are Learning

This project teaches:

* Semantic HTML5
* Responsive design
* Flexbox
* CSS Grid
* Media Queries
* Mobile-first design
* UI/UX principles
* JavaScript DOM manipulation
* Real-world folder structure
* Deployment workflow

---

# Recommended VS Code Extensions

Install:

* Live Server
* Prettier
* Auto Rename Tag
* HTML CSS Support
* JavaScript ES6 Snippets
* IntelliCode

---

# Your Next Mission

Once this project works:

1. Improve the design yourself
2. Add more sections
3. Build another responsive project without copying
4. Practice until responsive layouts become natural

That is how frontend developers become professional.
