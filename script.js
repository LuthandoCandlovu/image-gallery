// Image data with categories
const images = [
  {
    src: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=500&h=500&fit=crop",
    category: "nature",
    title: "Mountain Sunset",
    description: "Beautiful mountain landscape at sunset",
  },
  {
    src: "https://images.unsplash.com/photo-1477959858617-67f85cf4f1df?w=500&h=500&fit=crop",
    category: "city",
    title: "City Skyline",
    description: "Modern cityscape with skyscrapers",
  },
  {
    src: "https://images.unsplash.com/photo-1518005020951-eccb494ad742?w=500&h=500&fit=crop",
    category: "nature",
    title: "Forest Path",
    description: "Mystical forest with sun rays",
  },
  {
    src: "https://images.unsplash.com/photo-1511818966892-d7d671e672a2?w=500&h=500&fit=crop",
    category: "architecture",
    title: "Modern Building",
    description: "Contemporary architecture design",
  },
  {
    src: "https://images.unsplash.com/photo-1545569341-9eb8b30979d9?w=500&h=500&fit=crop",
    category: "nature",
    title: "Japanese Temple",
    description: "Traditional temple in autumn",
  },
  {
    src: "https://images.unsplash.com/photo-1449824913935-59a10b8d2000?w=500&h=500&fit=crop",
    category: "city",
    title: "City Streets",
    description: "Busy urban street at night",
  },
  {
    src: "https://images.unsplash.com/photo-1486325212027-8081e485255e?w=500&h=500&fit=crop",
    category: "architecture",
    title: "Glass Facade",
    description: "Modern glass building reflection",
  },
  {
    src: "https://images.unsplash.com/photo-1550850839-8dc894ed385a?w=500&h=500&fit=crop",
    category: "abstract",
    title: "Color Explosion",
    description: "Abstract colorful patterns",
  },
  {
    src: "https://images.unsplash.com/photo-1507525425510-56f2e7b59b9b?w=500&h=500&fit=crop",
    category: "nature",
    title: "Tropical Beach",
    description: "Paradise beach with palm trees",
  },
  {
    src: "https://images.unsplash.com/photo-1514565131-fce0801e5785?w=500&h=500&fit=crop",
    category: "abstract",
    title: "Geometric Shapes",
    description: "Modern geometric patterns",
  },
  {
    src: "https://images.unsplash.com/photo-1480714378408-67cf0d13bc1b?w=500&h=500&fit=crop",
    category: "city",
    title: "Downtown",
    description: "City life in downtown",
  },
  {
    src: "https://images.unsplash.com/photo-1488972685288-c3fd157d7c7a?w=500&h=500&fit=crop",
    category: "architecture",
    title: "Bridge Architecture",
    description: "Modern bridge design",
  },
];

// State
let currentFilter = "all";
let filteredImages = images;
let currentIndex = 0;

// DOM Elements
const galleryEl = document.getElementById("gallery");
const filterBtns = document.querySelectorAll(".filter-btn");
const prevBtn = document.getElementById("prevBtn");
const nextBtn = document.getElementById("nextBtn");
const counterEl = document.getElementById("counter");
const lightbox = document.getElementById("lightbox");
const lightboxImg = document.getElementById("lightboxImg");
const lightboxCaption = document.getElementById("lightboxCaption");
const closeLightbox = document.getElementById("closeLightbox");
const lightboxPrev = document.getElementById("lightboxPrev");
const lightboxNext = document.getElementById("lightboxNext");

// Render gallery
function renderGallery() {
  // Filter images
  if (currentFilter === "all") {
    filteredImages = images;
  } else {
    filteredImages = images.filter((img) => img.category === currentFilter);
  }

  // Update counter
  if (filteredImages.length > 0) {
    currentIndex = Math.min(currentIndex, filteredImages.length - 1);
    counterEl.textContent = `${currentIndex + 1} / ${filteredImages.length}`;
  } else {
    counterEl.textContent = "0 / 0";
    currentIndex = -1;
  }

  // Generate HTML
  let html = "";
  filteredImages.forEach((img, index) => {
    html += `
            <div class="gallery-item" data-index="${index}">
                <img src="${img.src}" alt="${img.title}" loading="lazy">
                <span class="category">${img.category}</span>
                <div class="overlay">
                    <h3>${img.title}</h3>
                    <p>${img.description}</p>
                </div>
            </div>
        `;
  });
  galleryEl.innerHTML = html;

  // Add click events
  document.querySelectorAll(".gallery-item").forEach((item) => {
    item.addEventListener("click", () => {
      const index = parseInt(item.dataset.index);
      openLightbox(index);
    });
  });

  // Highlight current item
  highlightCurrentItem();
}

// Highlight current item
function highlightCurrentItem() {
  document.querySelectorAll(".gallery-item").forEach((item, index) => {
    if (index === currentIndex) {
      item.style.border = "4px solid #ffd700";
      item.style.transform = "scale(1.02)";
    } else {
      item.style.border = "none";
      item.style.transform = "scale(1)";
    }
  });
}

// Navigation
function navigate(direction) {
  if (filteredImages.length === 0) return;

  if (direction === "prev") {
    currentIndex =
      (currentIndex - 1 + filteredImages.length) % filteredImages.length;
  } else {
    currentIndex = (currentIndex + 1) % filteredImages.length;
  }

  counterEl.textContent = `${currentIndex + 1} / ${filteredImages.length}`;
  highlightCurrentItem();
}

// Open lightbox
function openLightbox(index) {
  if (filteredImages.length === 0) return;

  currentIndex = index;
  const img = filteredImages[currentIndex];
  lightboxImg.src = img.src;
  lightboxCaption.textContent = `${img.title} - ${img.description}`;
  lightbox.classList.add("active");
  document.body.style.overflow = "hidden";
}

// Close lightbox
function closeLightboxFunc() {
  lightbox.classList.remove("active");
  document.body.style.overflow = "auto";
}

// Lightbox navigation
function lightboxNavigate(direction) {
  if (filteredImages.length === 0) return;

  if (direction === "prev") {
    currentIndex =
      (currentIndex - 1 + filteredImages.length) % filteredImages.length;
  } else {
    currentIndex = (currentIndex + 1) % filteredImages.length;
  }

  const img = filteredImages[currentIndex];
  lightboxImg.src = img.src;
  lightboxCaption.textContent = `${img.title} - ${img.description}`;
  highlightCurrentItem();
}

// Event Listeners
filterBtns.forEach((btn) => {
  btn.addEventListener("click", () => {
    filterBtns.forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");

    currentFilter = btn.dataset.filter;
    currentIndex = 0;
    renderGallery();
  });
});

prevBtn.addEventListener("click", () => navigate("prev"));
nextBtn.addEventListener("click", () => navigate("next"));

closeLightbox.addEventListener("click", closeLightboxFunc);

lightboxPrev.addEventListener("click", (e) => {
  e.stopPropagation();
  lightboxNavigate("prev");
});

lightboxNext.addEventListener("click", (e) => {
  e.stopPropagation();
  lightboxNavigate("next");
});

// Keyboard navigation
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape" && lightbox.classList.contains("active")) {
    closeLightboxFunc();
  }

  if (lightbox.classList.contains("active")) {
    if (e.key === "ArrowLeft") {
      lightboxNavigate("prev");
    } else if (e.key === "ArrowRight") {
      lightboxNavigate("next");
    }
  }
});

// Click outside to close
lightbox.addEventListener("click", (e) => {
  if (e.target === lightbox) {
    closeLightboxFunc();
  }
});

// Initialize
renderGallery();
