<div align="center">

# 📸 Image Gallery
### *Lightbox · Filters · Smooth Animations*

![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=for-the-badge&logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=for-the-badge&logo=css3&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)
![No Dependencies](https://img.shields.io/badge/Dependencies-None-brightgreen?style=for-the-badge)

> A sleek, fully responsive image gallery with category filtering, hover animations, and a fullscreen lightbox viewer — built with zero dependencies.

</div>

---

## ✨ Features

| | Feature | Description |
|---|---|---|
| 🔍 | **Category Filters** | Instantly filter by `All` · `Nature` · `City` · `Architecture` · `Abstract` |
| 💡 | **Lightbox Viewer** | Click any image for a fullscreen overlay with smooth zoom-in animation |
| 🎞️ | **Hover Effects** | Scale transitions and sliding overlay with title & description |
| ⌨️ | **Keyboard Navigation** | `←` `→` to navigate · `Escape` to close the lightbox |
| 🧭 | **Gallery Navigator** | Prev / Next controls with a live `3 / 12` counter |
| 📱 | **Fully Responsive** | Fluid grid layout that adapts from mobile to widescreen |

---

## 🚀 Quick Start

No installs. No build step. Just open and go.

```bash
# 1. Clone the repo
git clone https://github.com/your-username/image-gallery.git

# 2. Enter the folder
cd image-gallery

# 3. Open in browser
open index.html
```

> 💡 Or simply drag `index.html` into any modern browser — it works instantly.

---

## 🖱️ How to Use

### Browsing
- **Hover** any image → reveals title + description overlay
- Use **`←`** and **`→`** buttons at the bottom to cycle through images
- The **counter** (e.g. `3 / 12`) shows your current position

### Filtering

Click a category button to narrow the gallery:

| Button | Shows |
|---|---|
| **All** | Every image |
| **Nature** | Mountains · Forests · Beaches · Temples |
| **City** | Skylines · Streets · Downtown |
| **Architecture** | Buildings · Bridges · Facades |
| **Abstract** | Geometric art · Color explosions |

### Lightbox

| Action | Result |
|---|---|
| Click image | Opens fullscreen lightbox |
| `←` / `→` arrows | Navigate between images |
| `Escape` key | Close lightbox |
| Click outside image | Dismiss lightbox |

---

## 🗂️ Project Structure

```
image-gallery/
└── index.html     ← Everything: HTML + CSS + JS in one file
```

---

## 🖼️ Adding Your Own Images

Find the `images` array inside the `<script>` block in `index.html`:

```js
const images = [
  {
    src: "https://your-image-url.com/photo.jpg",
    category: "nature",        // nature | city | architecture | abstract
    title: "My Photo",
    description: "A short caption for this image",
  },
  // ...add more here
];
```

To add a **new category**, add a filter button in the HTML too:

```html
<button class="filter-btn" data-filter="travel">Travel</button>
```

---

## 📐 Responsive Breakpoints

| Screen | Columns |
|---|---|
| `> 900px` | 3–4 columns (auto-fill) |
| `768px – 900px` | 2–3 columns |
| `< 768px` | 1–2 columns |

---

## 🌐 Browser Support

| Browser | Status |
|---|---|
| ✅ Chrome / Edge | Full support |
| ✅ Firefox | Full support |
| ✅ Safari | Full support |
| ✅ Opera | Full support |

---

## 🎨 Tech Stack

- **HTML5** — Semantic structure
- **CSS3** — Grid · `backdrop-filter` · `aspect-ratio` · keyframe animations
- **Vanilla JS** — Zero frameworks, zero dependencies
- **Unsplash** — High-quality placeholder images via CDN

---

## 📄 License

Released under the [MIT License](LICENSE) — free to use, modify, and share.

---

<div align="center">

Made with ❤️ using pure **HTML · CSS · JS**

</div>
