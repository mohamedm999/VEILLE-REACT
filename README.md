# React Presentation with Reveal.js

> An interactive, professional presentation about React fundamentals built with **Reveal.js** and **Markdown**.

[![Reveal.js](https://img.shields.io/badge/Reveal.js-5.0-blue)](https://revealjs.com/)
[![License](https://img.shields.io/badge/License-MIT-green.svg)](LICENSE)

## 📋 Table of Contents

- [Overview](#-overview)
- [Features](#-features)
- [Project Structure](#-project-structure)
- [Quick Start](#-quick-start)
- [Editing Content](#-editing-content)
- [Customization](#-customization)
- [Keyboard Shortcuts](#-keyboard-shortcuts)
- [Advanced Features](#-advanced-features)
- [Deployment](#-deployment)
- [Troubleshooting](#-troubleshooting)
- [Resources](#-resources)

## 🎯 Overview

This presentation covers essential React concepts:
- **Declarative vs Imperative** programming paradigms
- **Component Composition** patterns
- **JSX** syntax and rules
- **Babel** transformation pipeline
- **Reconciliation** and Virtual DOM

**Target Audience:** Developers learning React fundamentals  
**Duration:** ~30 minutes  
**Language:** French

## ✨ Features

- 🎨 **Custom React-themed design** with gradient effects
- 📱 **Responsive layout** optimized for 1920x1080 displays
- 🎭 **Smooth transitions** with convex animations
- 💻 **Syntax highlighting** for code blocks (Monokai theme)
- 📝 **Speaker notes** support (press `S`)
- 🔄 **Hot reload** with keyboard shortcut (`R`)
- 🎯 **Progress bar** and slide numbers
- 📦 **Zero dependencies** - runs entirely from CDN

## 📁 Project Structure

```
Veille-react/
├── index.html          # Main HTML file with Reveal.js configuration
├── presentation.md     # Slide content in Markdown format
├── README.md          # This documentation file
└── examples/          # (Optional) Demo code examples
    ├── App.jsx
    ├── imperative.html
    └── demo/
```

### File Descriptions

| File | Purpose | Size |
|------|---------|------|
| `index.html` | Reveal.js loader with custom styling | ~15KB |
| `presentation.md` | All slide content and speaker notes | ~12KB |
| `README.md` | Project documentation | ~8KB |

## 🚀 Quick Start

### Option 1: Direct Browser Access

Simplest method for quick viewing:

```powershell
# Windows
start index.html

# Or double-click index.html
```

### Option 2: Local Server (Recommended)

Better for development with proper CORS handling:

```powershell
# Using Python 3
python -m http.server 8000

# Using PHP (Laragon users)
php -S localhost:8000

# Using Node.js
npx serve .

# Using Live Server (VS Code extension)
# Right-click index.html → Open with Live Server
```

Then open: **http://localhost:8000**

### Option 3: VS Code Live Server

1. Install "Live Server" extension
2. Right-click `index.html`
3. Select "Open with Live Server"
4. Auto-reload on file changes ✨

## ✏️ Editing Content

### Basic Markdown Syntax

Edit `presentation.md` using standard Markdown:

```markdown
# Main Title
Your content here

---

## Section Title
More content

- Bullet point 1
- Bullet point 2

---

### Code Example

```jsx
function Hello() {
  return <h1>Hello World</h1>;
}
```
```

### Slide Separators

- `---` (3 dashes) = New horizontal slide
- `--` (2 dashes) = New vertical slide (nested)

### Special Slide Classes

Add custom styling to slides:

```markdown
<!-- .slide: class="title-slide" -->
# Welcome Slide

---

<!-- .slide: class="section-header" -->
## Section Header
```

### Content Boxes

Use HTML for styled boxes:

```html
<div class="highlight-box">
Important information
</div>

<div class="warning-box">
Warning or caution
</div>

<div class="info-box">
Additional context
</div>
```

### Two-Column Layout

```html
<div class="two-columns">
<div>

### Left Column
Content here

</div>
<div>

### Right Column
Content here

</div>
</div>
```

### Speaker Notes

Add notes visible only in presenter mode:

```markdown
## Slide Title
Visible content

Note:
These notes are only visible when you press 'S'
```

## 🎨 Customization

### Color Scheme

Edit CSS variables in `index.html`:

```css
:root {
  --react-blue: #61dafb;      /* Primary accent */
  --react-dark: #20232a;      /* Dark background */
  --accent-green: #4ade80;    /* Success/highlight */
  --accent-purple: #a78bfa;   /* Secondary accent */
  --accent-orange: #fb923c;   /* Warning/emphasis */
}
```

### Font Sizes

Adjust typography in the `<style>` section:

```css
.reveal h1 { font-size: 2.5em; }  /* Main titles */
.reveal h2 { font-size: 1.8em; }  /* Section headers */
.reveal p  { font-size: 0.95em; } /* Body text */
.reveal pre code { font-size: 0.7em; } /* Code blocks */
```

### Presentation Dimensions

Modify in the JavaScript configuration:

```javascript
Reveal.initialize({
  width: 1920,    // Presentation width
  height: 1080,   // Presentation height
  margin: 0.1,    // 10% margin
  minScale: 0.2,
  maxScale: 2.0
});
```

### Transition Effects

Change slide transitions:

```javascript
Reveal.initialize({
  transition: 'convex', // none/fade/slide/convex/concave/zoom
  transitionSpeed: 'default', // default/fast/slow
  backgroundTransition: 'fade'
});
```

### Built-in Themes

Replace the theme link in `index.html`:

```html
<!-- Dark themes -->
<link rel="stylesheet" href="https://unpkg.com/reveal.js/dist/theme/night.css">
<link rel="stylesheet" href="https://unpkg.com/reveal.js/dist/theme/black.css">

<!-- Light themes -->
<link rel="stylesheet" href="https://unpkg.com/reveal.js/dist/theme/white.css">
<link rel="stylesheet" href="https://unpkg.com/reveal.js/dist/theme/beige.css">

<!-- Colorful themes -->
<link rel="stylesheet" href="https://unpkg.com/reveal.js/dist/theme/sky.css">
<link rel="stylesheet" href="https://unpkg.com/reveal.js/dist/theme/solarized.css">
```

### Code Highlighting Themes

Change syntax highlighting style:

```html
<!-- Dark themes -->
<link rel="stylesheet" href="https://unpkg.com/reveal.js/plugin/highlight/monokai.css">
<link rel="stylesheet" href="https://unpkg.com/reveal.js/plugin/highlight/zenburn.css">

<!-- Light themes -->
<link rel="stylesheet" href="https://unpkg.com/reveal.js/plugin/highlight/github.css">
```

## ⌨️ Keyboard Shortcuts

### Navigation

| Key | Action |
|-----|--------|
| `→` / `Space` | Next slide |
| `←` | Previous slide |
| `↑` / `↓` | Vertical navigation |
| `Home` | First slide |
| `End` | Last slide |
| `Enter` | Next slide (custom) |

### Presentation Modes

| Key | Action |
|-----|--------|
| `F` | Fullscreen mode |
| `S` | Speaker notes view |
| `ESC` / `O` | Overview mode |
| `B` / `.` | Pause/blackout |
| `?` | Show help overlay |

### Custom Shortcuts

| Key | Action |
|-----|--------|
| `R` | Reload presentation |

### Fragments

Control step-by-step reveals:

```markdown
- Item 1 <!-- .element: class="fragment" -->
- Item 2 <!-- .element: class="fragment" -->
- Item 3 <!-- .element: class="fragment" -->
```

## 🚀 Advanced Features

### Auto-Slide

Enable automatic progression:

```javascript
Reveal.initialize({
  autoSlide: 5000, // 5 seconds per slide
  loop: true,      // Loop at the end
  autoSlideStoppable: true
});
```

### PDF Export

1. Add `?print-pdf` to URL: `http://localhost:8000/?print-pdf`
2. Open print dialog (`Ctrl+P`)
3. Select "Save as PDF"
4. Choose "Landscape" orientation

### Speaker View

1. Press `S` to open speaker view
2. Shows:
   - Current slide
   - Next slide preview
   - Speaker notes
   - Timer
   - Slide number

### Vertical Slides

Create nested slide stacks:

```markdown
# Main Topic

--

## Subtopic 1

--

## Subtopic 2

---

# Next Main Topic
```

### Slide Backgrounds

```markdown
<!-- .slide: data-background="#ff0000" -->
# Red Background

---

<!-- .slide: data-background-image="image.jpg" -->
# Image Background
```

### Embedded Media

```markdown
## Video Example

<video controls width="600">
  <source src="demo.mp4" type="video/mp4">
</video>

---

## YouTube Embed

<iframe width="800" height="450" 
  src="https://www.youtube.com/embed/VIDEO_ID">
</iframe>
```

## 📤 Deployment

### GitHub Pages

1. **Create repository:**
   ```bash
   git init
   git add .
   git commit -m "Initial commit"
   git remote add origin https://github.com/username/repo.git
   git push -u origin main
   ```

2. **Enable GitHub Pages:**
   - Go to repository Settings
   - Navigate to Pages section
   - Select branch: `main`
   - Select folder: `/ (root)`
   - Click Save

3. **Access:** `https://username.github.io/repo-name/`

### Netlify

**Drag & Drop:**
1. Visit [netlify.com](https://netlify.com)
2. Drag project folder to deploy area
3. Get instant URL

**Git Integration:**
```bash
# Install Netlify CLI
npm install -g netlify-cli

# Deploy
netlify deploy --prod
```

### Vercel

```bash
# Install Vercel CLI
npm install -g vercel

# Deploy
vercel --prod
```

### Custom Server

Upload files via FTP/SFTP to any web server. No build process required!

## 🔧 Troubleshooting

### Slides Not Loading

**Problem:** Blank page or "Loading..." message

**Solutions:**
- Check browser console for errors (`F12`)
- Verify `presentation.md` exists in same folder
- Use local server instead of `file://` protocol
- Check internet connection (CDN resources)

### Markdown Not Rendering

**Problem:** Raw markdown visible instead of formatted slides

**Solutions:**
- Verify `data-markdown="presentation.md"` path is correct
- Check file encoding (should be UTF-8)
- Ensure proper slide separators (`---`)
- Clear browser cache

### Code Highlighting Not Working

**Problem:** Code blocks appear without syntax colors

**Solutions:**
- Verify language identifier in code fence:
  ```markdown
  ```jsx  ← Must specify language
  code here
  ```
  ```
- Check highlight plugin is loaded
- Try different highlighting theme

### Fonts Not Loading

**Problem:** Default system fonts instead of Inter/Fira Code

**Solutions:**
- Check internet connection (Google Fonts CDN)
- Wait for fonts to load (may take a few seconds)
- Use local font files if offline

### Performance Issues

**Problem:** Slow transitions or laggy animations

**Solutions:**
- Reduce image sizes
- Limit number of slides with heavy content
- Disable auto-animations:
  ```javascript
  Reveal.initialize({
    autoAnimate: false
  });
  ```
- Close other browser tabs

### CORS Errors

**Problem:** "Cross-Origin Request Blocked" errors

**Solutions:**
- Use local server (see Quick Start)
- Don't open via `file://` protocol
- Use browser extension to disable CORS (development only)

## 📚 Resources

### Official Documentation

- [Reveal.js Documentation](https://revealjs.com/) - Complete framework guide
- [Reveal.js GitHub](https://github.com/hakimel/reveal.js) - Source code and issues
- [Markdown Guide](https://www.markdownguide.org/) - Markdown syntax reference

### React Learning

- [React Official Docs](https://react.dev) - New React documentation
- [React Tutorial](https://react.dev/learn) - Interactive learning path
- [Babel Playground](https://babeljs.io/repl) - Test JSX transformations
- [React DevTools](https://react.dev/learn/react-developer-tools) - Browser extension

### Design & Inspiration

- [Reveal.js Themes](https://revealjs.com/themes/) - Built-in theme gallery
- [Slides.com](https://slides.com/) - Online Reveal.js editor
- [Speaker Deck](https://speakerdeck.com/) - Presentation inspiration

### Tools & Extensions

- [VS Code Live Server](https://marketplace.visualstudio.com/items?itemName=ritwickdey.LiveServer)
- [Markdown Preview Enhanced](https://marketplace.visualstudio.com/items?itemName=shd101wyy.markdown-preview-enhanced)
- [Reveal.js Export](https://github.com/astefanutti/decktape) - PDF export tool

## 🤝 Contributing

Feel free to:
- Report bugs or issues
- Suggest improvements
- Submit pull requests
- Share your customizations

## 📄 License

This project is open source and available under the MIT License.

## 👥 Authors

**Presented by:** Mohamed Moukhatri & Khadija Ameksa

---

**Ready to present!** 🚀 Edit `presentation.md` and reload to see your changes.

*Last updated: 2024*
